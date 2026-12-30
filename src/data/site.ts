export const base=import.meta.env.BASE_URL.replace(/\/$/,'');
export const u=(p:string)=>`${base}${p}`;
// Brand spelling is always "DigitalCrochet" (one word, capital D, capital C).
// The Pinterest handle below is a legacy account identifier and keeps its
// existing spelling; it is not the brand name.
export const brand={name:'DigitalCrochet',tagline:'Beginner crochet patterns',pinterestHandle:'@digitalecroche',pinterestUrl:'https://www.pinterest.com/digitalecroche/'};
export const ads={homepage:false,blogListing:false,articleHeader:false,inArticle:false,articleFooter:false,sidebar:false,mobile:false}; // AdSense placements: enable only after approval + consent setup
export const categories=['Crochet for Beginners','Crochet Tutorials','Crochet Patterns','Crochet Gifts','Crochet Accessories','Crochet Techniques','Crochet Home Decor','Crochet Sports','Seasonal Crochet Projects','Crochet Tools and Tips'];
