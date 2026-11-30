// https://editor.p5js.org/jht9629-nyu/sketches/f65NFieFu
// BareDOM test

// https://baredom.org/
// https://github.com/lenincompres/baredom

let acanvas;

function setup() {
  acanvas = createCanvas(400, 400);
}

function draw() {

  background(220);
}

// document.body.set({
//   h1: "Hello World",
//   p: "This is a DOM element",
//   buttbon: {
//     text: "Alert Button",
//     onclick: () => alert("Button was clicked"),
//   },
//   input: {
//     width: "100em",
//   },
// });

const _count = new Binder(0);
const _fSize = new Binder(12);

document.body.set({
  h1: {
    text: _count.as((c) => `Count: ${c}`),
  },
  button: {
    text: "Increment",
    onclick: () => _count.value++,
  },
});

// document.body.set({
//   input: {
//     id: "myInput",
//     placeholder: "Type value here",
//     onchange: (event) => alert(myInput.value),
//     click: (event) =>
//       alert(
//         "It recognizes event types to add listeners; as well as event methods."
//       ),
//   },
//   goBtn: {
//     tag: "button",
//     class: "green-button",
//     innerText: "Go",
//     addEventListener: {
//       type: "click",
//       listener: (event) => (myInput.value = "Go Button clicked"),
//     },
//   },
//   "button#cancelBtn.red-button": {
//     text: "Cancel",
//     onclick: (event) => alert("The cancel button was clicked"),
//   },
// });

// goBtn.style.border = "solid 2px lime";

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
