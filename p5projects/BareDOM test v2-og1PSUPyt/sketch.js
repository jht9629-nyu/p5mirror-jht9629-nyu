// https://editor.p5js.org/jht9629-nyu/sketches/og1PSUPyt
// BareDOM test v2

// https://baredom.org/
// https://github.com/lenincompres/baredom

let acanvas;

function setup() {
  acanvas = createCanvas(400, 400);
}

function draw() {
  background(220);
}

const _count = new Binder(0);
const _fSize = new Binder(12);
const _slidenum = new Binder(50);

let sizes = [1, 2, 4, 8, 12, 16, 24, 32, 40, 48];
let sizeOptions = sizes.map((n) => ({ text: "pixel-" + n, value: n }));
let my = {};
my.pixelSize = 24;

Binder.set(my, { pixelSize: my.pixelSize });

document.body.set({
  "button#pixLowBtn": {
    text: "pixLow",
    onclick: () => {
      my.pixelSize = 1;
    },
  },
  "button#pixHiBtn": {
    text: "pixHi",
    onclick: () => {
      my.pixelSize = 48;
    },
  },
  select: {
    option: sizeOptions,
    onchange: (event) => {
      my.pixelSize = event.target.value;
    },
    value: my._pixelSize.as((value) => value),
  },
  br: {},
  "button#lowBtn": {
    text: "Low",
    onclick: () => {
      _slidenum.value = 0;
    },
  },
  "button#hiBtn": {
    text: "Hi",
    onclick: () => {
      _slidenum.value = 100;
    },
  },
  input: {
    type: "range",
    min: "0",
    max: "100",
    step: "any",
    value: _slidenum.as((value) => value),
    oninput: (event) => (_slidenum.value = event.target.value),
    // addEventListener: {
    //   type: "input",
    //   listener: (event) => (_slidenum.value = event.target.value),
    // },
  },
  span: {
    text: _slidenum.as((value) => "Value:" + value),
  },
  h1: {
    text: _count.as((c) => `Count: ${c}`),
  },
  button: {
    text: "Increment",
    onclick: () => {
      _count.value++;
      _fSize.value++;
    },
  },
});

const _fieldEnabled = new Binder(false);

const myMain = DOM.let("main", {
  div: {
    style: {
      padding: "1em",
      background: _fieldEnabled.as({
        false: "gray",
        true: "green",
      }),
      // the key 'default' can be used for multiple values of the binder
      color: _fieldEnabled.as("silver", "lightgreen"),
      // with primitive arguments (or an array) the method returns one based on the integer value of the binder (false = 0, true = 1)
    },
    input: {
      enabled: _fieldEnabled,
      value: _fieldEnabled.as((value) => `The field is: ${value}.`),
    },
    button: {
      // class: {
      //   enabled: _fieldEnabled,
      //   // classes passed as object keys can be bound as well.
      // },
      text: "toggle",
      onclick: () => {
        _fSize.value += 1;
        _fieldEnabled.value = !_fieldEnabled.value;
      },
    },
  },
});

DOM.set({
  header: {
    h1: "Example of binding",
  },
  main: myMain,
  footer: {
    p: {
      text: "Foo",
      fontSize: _fSize.as((v) => v + "pt"),
    },
  },
});

// https://editor.p5js.org/jht9629-nyu/sketches/f65NFieFu
// BareDOM test
