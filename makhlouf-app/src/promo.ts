// Promotions sur le prix principal. Mettez le % de réduction par véhicule (id), ou retirez la ligne.
export const PROMO:Record<string,number>={
  'kia-picanto':10,
  'renault-clio-5':15,
  'peugeot-208':20,
  'dacia-duster':10,
  'hyundai-tucson':12,
};
export const promoPct=(c:any)=>c?.ok===false?0:(PROMO[c?.id]||0);
export const promoPrice=(c:any)=>Math.round(c.p*(1-promoPct(c)/100));
