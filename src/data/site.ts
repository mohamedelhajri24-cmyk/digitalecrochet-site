export const base=import.meta.env.BASE_URL.replace(/\/$/,'');
export const u=(p:string)=>`${base}${p}`;
export const ads={homepage:false,blogListing:false,articleHeader:false,inArticle:false,articleFooter:false,sidebar:false,mobile:false}; // AdSense placements: enable only after approval + consent setup
export const categories=['Crochet for Beginners','Crochet Tutorials','Crochet Patterns','Crochet Gifts','Crochet Accessories','Crochet Techniques','Crochet Home Decor','Crochet Sports','Seasonal Crochet Projects','Crochet Tools and Tips'];
