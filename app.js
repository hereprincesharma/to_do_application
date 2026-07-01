let todo = [];
let Request= prompt("Enter a task to do");

while(true){
    if(Request=="quit"){
        console.log("to-do quiting");
        break;
    }

    if(Request == "list"){
        console.log("--------");
        for(let i=0;i<todo.length;i++){
            console.log(i,todo[i]);
        }
        console.log("--------");
    }
    else if(Request=="add"){
        let task = prompt("Enter a task to add ");
        todo.push(task);
        console.log("task added");   
    }
    else if(Request=="delete"){
        let idx = prompt("Enter a index of task to delete");
        todo.splice(idx,1);
        console.log("task deleted");
    }
    else{
        console.log("Wrong Request");
    }
    Request = prompt("Enter a task to do");
}