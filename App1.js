const heading = React.createElement("div", { id: "parent" },
    [React.createElement("div", { id: "child" },
        [
            React.createElement("h1", {}, "Hello i am a nested div elemeent"), React.createElement("h2", {}, "Hello i am a nested div elemeent")
        ]),
        
        
        React.createElement("div", { id: "child2" },
        [
            React.createElement("h1", {}, "Hello i am a nested div elemeent"), React.createElement("h2", {}, "Hello i am a nested div elemeent")
        ])
    ]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);