const flags = await (await fetch("./flags.json")).json();
console.log(flags);

const frameW = 600;
const frameH = 400;
const colorSensitivity = 0.35

const resultCanvas = document.getElementById("resultCanvas");
const rctx = resultCanvas.getContext("2d");
const targetCanvas = document.getElementById("targetCanvas");
const tctx = targetCanvas.getContext("2d");
const inputCanvas = document.getElementById("inputCanvas");
const ictx = inputCanvas.getContext("2d");

document.getElementById("resultCanvas").width = frameW
document.getElementById("resultCanvas").height = frameH
document.getElementById("targetCanvas").width = frameW
document.getElementById("targetCanvas").height = frameH
document.getElementById("inputCanvas").width = frameW
document.getElementById("inputCanvas").height = frameH



document.getElementById("guessButton").onclick = makeGuess;
selectTarget();

function selectTarget(){ //select a flag
    let targetIndex = randInt(0,5);
    drawFlag(tctx,targetIndex,false)

}

function makeGuess(){
    console.log("guess")
    document.getElementById("guessButton").disabled = true
    drawFlag(ictx,randInt(0,5),true)
}
function enableInput(){
    document.getElementById("guessButton").disabled = false
}
function combineFlags(){
  let inputImg = ictx.getImageData(0,0,frameW,frameH)
  let targetImg = tctx.getImageData(0,0,frameW,frameH)
  
  console.log("calculating overlap")
  let overlap = calculateOverlap(inputImg,targetImg) //gets pixel data
  let resultImg = new ImageData(frameW,frameH) //creates image data object
  resultImg.data.set(overlap)
  console.log(resultImg)
  rctx.putImageData(resultImg,0,0)
}

function drawFlag(ctx,id, playerInput){ //draws flag on canvas
    //playerInput: bool to determine if the onload function should enable input or calculate the overlap
    const flag = flags.packages.un[id] //select flag
    //calculate proportions
    let flagW = flag.dimensions[0]
    let flagH = flag.dimensions[1]
    let img;
    if (flagW/flagH > frameW/frameH){
        img = new Image(flagW*100,flagH*100)
        img.src = flag.imgpath
        img.crossOrigin = "Anonymous";
        let w = frameW
        let h = frameW*(flagH/flagW)
        if (playerInput){
            console.log("calculate overlap")
            img.onload = ()=>{ctx.drawImage(img,0,(frameH-h)/2,w,h); combineFlags()}
        }else{
            img.onload = ()=>{ctx.drawImage(img,0,(frameH-h)/2,w,h); enableInput()}
        }
        
    }else{
        img = new Image(flagW*100,flagH*100)
        img.src = flag.imgpath
        img.crossOrigin = "Anonymous";
        let w = frameH*(flagW/flagH)
        let h = frameH
        if (playerInput){
            console.log("calculate overlap")
            img.onload = ()=>{ctx.drawImage(img,(frameW-w)/2,0,w,h); combineFlags()}
        }else{
            img.onload = ()=>{ctx.drawImage(img,(frameW-w)/2,0,w,h); enableInput()}
        }
        
    }
}

function calculateOverlap(input, target){
    console.log("input",input)
    console.log("target",target)
    let overlap = []
    for(let i = 0; i<target.data.length-4; i+=4){
        if (colorDistance(input.data[i], input.data[i+1], input.data[i+2], target.data[i], target.data[i+1], target.data[i+2]) < Math.pow(colorSensitivity,2) && target.data[i+3]>0 && input.data[i+3]>0){
            overlap.push(target.data[i], target.data[i+1], target.data[i+2], target.data[i+3])
        }else{
            overlap.push(0,0,0,0)
        }
    }
    return overlap;
}

function colorDistance(r1,g1,b1,r2,g2,b2){
    return Math.pow((r1-r2)/255,2)+Math.pow((g1-g2)/255,2)+Math.pow((b1-b2)/255,2)
}

function randInt(min,max){
    return Math.floor(Math.random() * (max - min + 1)) + min;
}