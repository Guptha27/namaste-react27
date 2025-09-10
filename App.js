// const heading = React.createElement("h1", {id: "heading"}, "Hello worldu");

// const root = ReactDOM.createRoot(document.getElementById("root"));

// root.render(heading);


const parent=React.createElement("div",{id:"parent"},
    [React.createElement("div",{id:"child1"},
        [React.createElement("h1",{},"hi i'm H1"),React.createElement("h2",{},"hi i'm H2"),
        ]),
    React.createElement("div",{id:"child2"},
        [React.createElement("h1",{},"hi i'm H1"),React.createElement("h2",{},"hi i'm H2"),
        ])
    ]
);

const root=ReactDOM.createRoot(document.getElementById("root"));

root.render(parent);
