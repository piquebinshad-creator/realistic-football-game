
export function createInput(container) {
  const input = {
    moveX: 0,
    moveY: 0,
    sprint: false,
    shoot: false,
    pass: false,
    joystickActive: false
  };

  const joystick = document.createElement("div");
  joystick.id = "joystick";

  const stick = document.createElement("div");
  stick.id = "joystick-stick";

  joystick.appendChild(stick);
  container.appendChild(joystick);

  const buttons = document.createElement("div");
  buttons.id = "game-buttons";

  buttons.innerHTML = `
    <button id="shoot-btn">SHOOT</button>
    <button id="pass-btn">PASS</button>
    <button id="sprint-btn">SPRINT</button>
  `;

  container.appendChild(buttons);

  let pointerId = null;

  function updateJoystick(event) {
    const rect = joystick.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    let dx = event.clientX - centerX;
    let dy = event.clientY - centerY;

    const maxDistance = 45;
    const distance = Math.hypot(dx, dy);

    if (distance > maxDistance) {
      dx = (dx / distance) * maxDistance;
      dy = (dy / distance) * maxDistance;
    }

    stick.style.transform =
      `translate(${dx}px, ${dy}px)`;

    input.moveX = dx / maxDistance;
    input.moveY = -dy / maxDistance;
  }

  joystick.addEventListener("pointerdown", event => {
    event.preventDefault();

    pointerId = event.pointerId;
    input.joystickActive = true;

    joystick.setPointerCapture(pointerId);
    updateJoystick(event);
  });

  joystick.addEventListener("pointermove", event => {
    if (event.pointerId !== pointerId) return;
    updateJoystick(event);
  });

  function releaseJoystick() {
    pointerId = null;
    input.joystickActive = false;
    input.moveX = 0;
    input.moveY = 0;
    stick.style.transform = "translate(0px, 0px)";
  }

  joystick.addEventListener("pointerup", releaseJoystick);
  joystick.addEventListener("pointercancel", releaseJoystick);

  function bindButton(id, property) {
    const button = document.getElementById(id);

    button.addEventListener("pointerdown", event => {
      event.preventDefault();
      input[property] = true;
    });

    button.addEventListener("pointerup", () => {
      input[property] = false;
    });

    button.addEventListener("pointercancel", () => {
      input[property] = false;
    });

    button.addEventListener("pointerleave", () => {
      input[property] = false;
    });
  }

  bindButton("shoot-btn", "shoot");
  bindButton("pass-btn", "pass");
  bindButton("sprint-btn", "sprint");

  return input;
}