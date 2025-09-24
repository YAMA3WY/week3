let posX,posY,d;

function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);
 

  posX = width/2;
  posY = height/2;
  d = 100;

}

function draw() {
background (222,90,22,35); //paint background every 1 time; or it got black tail

stroke ('black');
strokeWeight (2);
fill ('red');
circle(posX,posY,d);
fill ('purple');
circle(posX,posY,d/2);
stroke ('black');
strokeWeight (2);
noFill();//Fill is CAPITALLLLLLLLLLL!
rect (posX,posY,d/4);
 posX += 10;
 posY += 1;
}
