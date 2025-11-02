//Create Element in normal js


// const header1= document.createElement('h1');
// header1.innerText = "Aditya Singh";
// header1.style.backgroundColor="black";
// header1.style.fontSize = "40px";
// header1.style.color = "white";

// const header2= document.createElement('h2');
// header2.innerText = "Vijaya Singh";
// header2.style.backgroundColor="black";
// header2.style.fontSize = "30px";
// header2.style.color = "white";


// const root = document.getElementById('root');
// root.append(header1);
// root.append(header2);



// create element in React js

const React = {
    createElement: function(tag,styles,children){
        const element = document.createElement(tag);
        element.innerText = children;
        for(let key in styles){
            element.style[key]=styles[key];
        }
        return element;
    }
}

const ReactDOM = {
    render: function(element,root){
        root.append(element);
    }
}

const header1 = React.createElement('h1',{fontSize:"30px", backgroundColor:"blue", color:"white"},'Adi Singh');
const header2 = React.createElement('h3',{fontSize:"20px",backgroundColor:"red",color:"white"},'Vijaya Singh');

ReactDOM.render(header1,document.getElementById('root'));
ReactDOM.render(header2,document.getElementById('root'));
