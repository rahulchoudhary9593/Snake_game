  let box = 25, rows = 17, cols = 17;
    let canvas = document.getElementById("board");
    canvas.width = cols * box;
    canvas.height = rows * box;
    let ctx = canvas.getContext("2d");

    let snake = [{ x: 5 * box, y: 5 * box }];
    let food = { x: 10 * box, y: 10 * box };
    let dx = 0, dy = 0;

    document.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp" && dy === 0) { dx = 0; dy = -1; }
      if (e.key === "ArrowDown" && dy === 0) { dx = 0; dy = 1; }
      if (e.key === "ArrowLeft" && dx === 0) { dx = -1; dy = 0; }
      if (e.key === "ArrowRight" && dx === 0) { dx = 1; dy = 0; }
    });

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

     
      ctx.fillStyle = "yellow";
      ctx.fillRect(food.x, food.y, box, box);


      let head = { x: snake[0].x + dx * box, y: snake[0].y + dy * box };
      snake.unshift(head);

      if (head.x === food.x && head.y === food.y) {
        food.x = Math.floor(Math.random() * cols) * box;
        food.y = Math.floor(Math.random() * rows) * box;
      } else {
        snake.pop();
      }

 
      ctx.fillStyle = "white";
      for (let s of snake) {
        ctx.fillRect(s.x, s.y, box, box);
      }


      if (
        head.x < 0 || head.y < 0 || 
        head.x >= cols * box || head.y >= rows * box ||
        snake.slice(1).some(s => s.x === head.x && s.y === head.y)
      ) {
        alert("Game Over");
        location.reload();
      }
    }

    setInterval(draw, 100);
