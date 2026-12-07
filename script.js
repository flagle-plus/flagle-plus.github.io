import flags from './flags.json' assert { type: 'json' };
console.log(flags);
let flags = {}
const resultCanvas = document.getElementById("resultCanvas");
const rctx = resultCanvas.getContext("2d");
const targetCanvas = document.getElementById("targetCanvas");
const tctx = targetCanvas.getContext("2d");
const inputCanvas = document.getElementById("inputCanvas");
const ictx = inputCanvas.getContext("2d");
const frameW = 3000;
const frameH = 2000;

/*fetch('https://github.com/flagle-plus/flagle-plus.github.io/flags.json')
    .then(response => {
        if (!response.ok) {
           throw new Error("HTTP error " + response.status);
       }
       return response.json();
    })
    .then(data => {
        //flags = data;
        //start();
        console.log("read file successfully")
        console.log(data)
    })
    .catch(error => {
        console.error('Error loading JSON:', error);
    });
*/
function start(){
  drawFlag(tctx,5);
  drawFlag(ictx,4);
  let inputImg = ictx.getImageData(0,0,frameW,frameH)
  let targetImg = tctx.getImageData(0,0,frameW,frameH)
  let overlap = calculateOverlap(inputImg,targetImg)

}

function drawFlag(ctx,id){ //draws flag on canvas
    const flag = flags.packages.un[id] //select flag
    //calculate proportions
    let flagW = flag.dimensions[0]
    let flagH = flag.dimensions[1]
    let img;
    if (flagW/flagH > frameW/frameH){
        img = new Image(flagW*100,flagH*100)
        img.src = flag.imgpath
        let w = frameW
        let h = frameW*(flagH/flagW)
        ctx.drawImage(img,0,(frameH-h)/2,w,h)
        
    }else{
        img = new Image(flagW*100,flagH*100)
        img.src = flag.imgpath
        let w = frameH*(flagW/flagH)
        let h = frameH
        ctx.drawImage(img,(frameW-w)/2,0,w,h)
    }
}

function calculateOverlap(input, target){
    
}