let rollerFrames = []; // 儲存雲霄飛車動畫的陣列
let frameCountTotal = 24; // 總共有24張圖片
let currentFrame = 0; // 目前顯示的影格

// preload() 會確保所有內容載入完成後，才會開始執行 setup()
function preload() {
  // 預先載入所有圖片
  // 檔名格式為 roller_.1.png, roller_.2.png, ...
  // 根據您的說明，檔名為 0.png, 1.png, ..., 23.png
  for (let i = 0; i < frameCountTotal; i++) {
    let path = `1/roller/${i}.png`;
    rollerFrames.push(loadImage(path));
  }
}

function setup() {
  // 建立一個全視窗的畫布
  createCanvas(windowWidth, windowHeight);
  // 設定動畫播放速度
  frameRate(24);
}

function draw() {
  // 設定背景顏色
  background('#003566');

  // 取得目前要顯示的圖片
  let img = rollerFrames[currentFrame];

  // 檢查圖片是否已成功載入且有寬度，這可以有效避免閃爍
  if (img && img.width > 0) {
    // 將圖片顯示在畫布正中間
    image(img, (width - img.width) / 2, (height - img.height) / 2);

    // 更新到下一個影格，如果到底了就從頭開始
    currentFrame = (currentFrame + 1) % frameCountTotal;
  }
}

// 當瀏覽器視窗大小改變時，重新調整畫布大小
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
