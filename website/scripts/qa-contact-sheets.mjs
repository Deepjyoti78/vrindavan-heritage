import sharp from 'sharp';
const dir='../design/screenshots/complete';
const routes=['home','about','vision','architecture','hospitality','experiences','exhibitions','campus','heritage','gallery','development','contact'];
for(const view of ['desktop','mobile']){
 for(const section of ['', '-editorial']){
  const layers=[];
  for(let i=0;i<routes.length;i++){
   const file=`${dir}/${routes[i]}-${view}${section}.jpg`;
   try{const buf=await sharp(file).resize(300,260,{fit:'contain',background:'#e5dccd'}).jpeg().toBuffer();const x=(i%4)*320,y=Math.floor(i/4)*300;layers.push({input:buf,left:x+10,top:y});layers.push({input:Buffer.from(`<svg width="320" height="30"><text x="10" y="20" font-family="Arial" font-size="14" fill="#39372f">${routes[i]} · ${view}${section}</text></svg>`),left:x,top:y+265});}catch(e){console.error(file,e.message);}
  }
  await sharp({create:{width:1280,height:900,channels:3,background:'#f3efe6'}}).composite(layers).jpeg({quality:85}).toFile(`${dir}/review-${view}${section}.jpg`);
 }
}
console.log('Four screenshot review sheets saved.');
