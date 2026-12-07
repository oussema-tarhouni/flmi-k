require('dotenv').config();
const express=require('express'),cors=require('cors'),mysql=require('mysql2/promise'),bcrypt=require('bcryptjs'),jwt=require('jsonwebtoken'),
multer=require('multer'),path=require('path'),fs=require('fs'),crypto=require('crypto'),rateLimit=require('express-rate-limit');
const {PORT=3000,DB_HOST='localhost',DB_USER='root',DB_PASSWORD='',DB_NAME='makhlouf',JWT_SECRET,CORS_ORIGIN='*',ADMIN_PASSWORD='admin123',UPLOAD_DIR='uploads',STATIC_DIR}=process.env;
if(!JWT_SECRET||JWT_SECRET.length<16){console.error('Set JWT_SECRET (16+ chars) in .env');process.exit(1)}
if(!/^[A-Za-z0-9_]+$/.test(DB_NAME)){console.error('Bad DB_NAME');process.exit(1)}
const up=path.resolve(UPLOAD_DIR);fs.mkdirSync(up,{recursive:true});
const S=(v,n=255)=>v==null?null:String(v).slice(0,n),B=v=>v?1:0,N=(v,d=0)=>Number.isFinite(+v)?+v:d;
const app=express();let db;
app.use(cors({origin:CORS_ORIGIN=='*'?true:CORS_ORIGIN.split(',').map(s=>s.trim())}));
app.use(express.json({limit:'12mb'}));
app.use('/uploads',(req,res,n)=>{res.set('X-Content-Type-Options','nosniff');n()},express.static(up,{maxAge:'7d'}));
const auth=(req,res,next)=>{try{req.u=jwt.verify((req.headers.authorization||'').replace(/^Bearer /,''),JWT_SECRET);next()}catch{res.status(401).json({error:'Unauthorized'})}};
const wrap=f=>(req,res)=>f(req,res).catch(e=>{console.error(e);res.status(500).json({error:'Server error'})});
const lim=rateLimit({windowMs:15*60*1000,max:10,standardHeaders:true,legacyHeaders:false,message:{error:'Too many attempts, try again in 15 minutes'}});

app.post('/api/login',lim,wrap(async(req,res)=>{
 const [[a]]=await db.query('SELECT * FROM admins WHERE username=?',['admin']);
 if(!a||!(await bcrypt.compare(String(req.body.password||''),a.password_hash)))return res.status(401).json({error:'Wrong password'});
 res.json({token:jwt.sign({id:a.id},JWT_SECRET,{expiresIn:'8h'}),mustChange:!!a.must_change})}));
app.get('/api/me',auth,wrap(async(req,res)=>{const [[a]]=await db.query('SELECT must_change FROM admins WHERE id=?',[req.u.id]);if(!a)return res.status(401).json({error:'Unauthorized'});res.json({mustChange:!!a.must_change})}));
app.post('/api/password',auth,wrap(async(req,res)=>{
 const {current,next}=req.body,[[a]]=await db.query('SELECT * FROM admins WHERE id=?',[req.u.id]);
 if(!a||!(await bcrypt.compare(String(current||''),a.password_hash)))return res.status(400).json({error:'Current password is wrong'});
 if(String(next||'').length<6)return res.status(400).json({error:'Minimum 6 characters'});
 await db.query('UPDATE admins SET password_hash=?,must_change=0 WHERE id=?',[await bcrypt.hash(String(next),12),a.id]);res.json({ok:true})}));

app.get('/api/content',wrap(async(req,res)=>{
 const q=async s=>(await db.query(s))[0];
 const [cars,locs,revs,hero,sets,trs]=await Promise.all(['SELECT * FROM cars ORDER BY sort_order','SELECT name FROM locations ORDER BY sort_order','SELECT * FROM reviews ORDER BY sort_order','SELECT car_id FROM hero_slides ORDER BY sort_order','SELECT k,v FROM settings','SELECT lang,k,v FROM translations'].map(q));
 res.set('Cache-Control','no-store');
 if(!cars.length&&!sets.length)return res.json({});
 const SS={};sets.forEach(r=>{try{SS[r.k]=JSON.parse(r.v)}catch{}});const tr={fr:{},en:{},ar:{}};trs.forEach(r=>tr[r.lang]&&(tr[r.lang][r.k]=r.v));
 res.json({v:1,S:SS,tr,locs:locs.map(l=>l.name),hero:hero.map(h=>h.car_id),
  cars:cars.map(c=>({id:c.id,n:c.name,c:c.category,a:!!c.automatic,s:c.seats,b:c.bags,p:+c.price,ok:!!c.available,ac:!!c.ac,fuel:c.fuel||'',yr:c.year||'',w:c.wiki||'',img:c.image||'',ab:c.about||'',d:{fr:c.desc_fr||'',en:c.desc_en||'',ar:c.desc_ar||''}})),
  reviews:revs.map(r=>({n:r.author,m:{fr:r.info_fr||'',en:r.info_en||''},w:{fr:r.when_fr||'',en:r.when_en||''},t:r.body||'',nw:!!r.is_new,stars:!!r.stars}))})}));

app.put('/api/content',auth,wrap(async(req,res)=>{
 const d=req.body||{};if(!Array.isArray(d.cars)||!d.cars.length)return res.status(400).json({error:'At least one vehicle required'});
 const ids=new Set(),cars=d.cars.filter(c=>c&&c.id&&!ids.has(c.id)&&ids.add(String(c.id)));
 const cn=await db.getConnection();
 try{await cn.beginTransaction();
  for(const t of ['hero_slides','cars','locations','reviews','settings','translations'])await cn.query('DELETE FROM '+t);
  for(const [i,c] of cars.entries())await cn.query('INSERT INTO cars(id,sort_order,name,category,automatic,seats,bags,price,available,ac,fuel,year,wiki,image,about,desc_fr,desc_en,desc_ar) VALUES(?)',[[S(c.id,100),i,S(c.n,150)||'Car',S(c.c,50)||'city',B(c.a),N(c.s,5),N(c.b,2),N(c.p),B(c.ok),c.ac===false?0:1,S(c.fuel,80),S(c.yr,10),S(c.w,150),S(c.img,8e6),S(c.ab,5000),S(c.d?.fr,2000),S(c.d?.en,2000),S(c.d?.ar,2000)]]);
  for(const [i,l] of (d.locs||[]).entries())await cn.query('INSERT INTO locations(sort_order,name) VALUES(?)',[[i,S(l,200)||'-']]);
  for(const [i,r] of (d.reviews||[]).entries())await cn.query('INSERT INTO reviews(sort_order,author,info_fr,info_en,when_fr,when_en,body,is_new,stars) VALUES(?)',[[i,S(r.n,150)||'-',S(r.m?.fr,150),S(r.m?.en,150),S(r.w?.fr,100),S(r.w?.en,100),S(r.t,3000),B(r.nw),B(r.stars)]]);
  let h=0;for(const id of d.hero||[])if(ids.has(id))await cn.query('INSERT INTO hero_slides(sort_order,car_id) VALUES(?)',[[h++,id]]);
  for(const [k,v] of Object.entries(d.S||{}))await cn.query('INSERT INTO settings(k,v) VALUES(?)',[[S(k,60),JSON.stringify(v).slice(0,8e6)]]);
  for(const l of ['fr','en','ar'])for(const [k,v] of Object.entries(d.tr?.[l]||{}))await cn.query('INSERT INTO translations(lang,k,v) VALUES(?)',[[l,S(k,100),S(v,5000)||'']]);
  await cn.commit();res.json({ok:true})}catch(e){await cn.rollback();throw e}finally{cn.release()}}));

const MT={'image/jpeg':'.jpg','image/png':'.png','image/webp':'.webp','image/gif':'.gif'};
const upl=multer({storage:multer.diskStorage({destination:up,filename:(r,f,cb)=>cb(null,crypto.randomBytes(12).toString('hex')+MT[f.mimetype])}),limits:{fileSize:5*1024*1024},fileFilter:(r,f,cb)=>cb(MT[f.mimetype]?null:new Error('Only JPG, PNG, WEBP, GIF'),!!MT[f.mimetype])});
app.post('/api/upload',auth,(req,res)=>upl.single('file')(req,res,e=>e||!req.file?res.status(400).json({error:e?.message||'No file'}):res.json({url:'/uploads/'+req.file.filename})));
if(STATIC_DIR&&fs.existsSync(STATIC_DIR))app.use(express.static(path.resolve(STATIC_DIR)));

(async()=>{
 const c=await mysql.createConnection({host:DB_HOST,user:DB_USER,password:DB_PASSWORD,multipleStatements:true});
 await c.query('CREATE DATABASE IF NOT EXISTS `'+DB_NAME+'` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci');await c.end();
 db=mysql.createPool({host:DB_HOST,user:DB_USER,password:DB_PASSWORD,database:DB_NAME,multipleStatements:true,connectionLimit:10,charset:'utf8mb4'});
 await db.query(fs.readFileSync(path.join(__dirname,'schema.sql'),'utf8'));
 const [[a]]=await db.query('SELECT COUNT(*) n FROM admins');
 if(!a.n){await db.query('INSERT INTO admins(username,password_hash,must_change) VALUES(?,?,1)',['admin',await bcrypt.hash(ADMIN_PASSWORD,12)]);console.log('Admin created (user: admin). Change the password after first login.')}
 app.listen(PORT,()=>console.log('API on :'+PORT));
})().catch(e=>{console.error('Startup failed:',e.message);process.exit(1)});
