let tasksdata={}
const todo=document.querySelector('#todo');
const progress=document.querySelector('#progress');
const done=document.querySelector('#done');
let draggedItem=null;
const columns=[todo,progress,done];
function addtask(title , desc ,column){
    const div=document.createElement("div")

            div.classList.add("task")
            div.setAttribute("draggable","true")
            div.innerHTML=`
            <h2>${title}</h2>
            <p>${desc}</p>
            <button id="delbtn">Delete</button>
            `
            column.appendChild(div)
            div.addEventListener("drag", (e)=>{
                draggedItem=div;

            })
            const deletebtn=div.querySelector("#delbtn");
            deletebtn.addEventListener("click",()=>{
                div.remove();
                updatetaskcount();
            })

}
function updatetaskcount(){
columns.forEach(col=>{
            const tasks=col.querySelectorAll(".task");
            const count=col.querySelector(".right");
             
            tasksdata[col.id]=Array.from(tasks).map(t => {
                 return{
                    title:t.querySelector("h2").innerText,
                    description:t.querySelector("p").innerText
                 }
            })
            localStorage.setItem("tasks",JSON.stringify(tasksdata));

            count.innerText=tasks.length;
        })
}
if(localStorage.getItem("tasks")){
    const data=JSON.parse(localStorage.getItem("tasks"));
    console.log(data);
    for(const col in data){
        const column=document.querySelector(`#${col}`);
        data[col].forEach(task=>{
            // const div=document.createElement("div")

            // div.classList.add("task")
            // div.setAttribute("draggable","true")
            // div.innerHTML=`
            // <h2>${task.title}</h2>
            // <p>${task.description}</p>
            // <button>Delete</button>
            // `
            // column.appendChild(div)
            // div.addEventListener("drag",(e)=>{
            //     draggedItem=div;

            // })
            addtask(task.title,task.desc,column);
        })
        // const tasks=document.querySelectorAll(".task");
        // const count=document.querySelector(".right");
        // count.innerText=tasks.length;
        updatetaskcount();
    }
}

const tasks=document.querySelectorAll(".task");
tasks.forEach(task => {
  task.addEventListener("drag",(e) => {
    console.log("dragging",e);
    draggedItem=task;
  })
})

function addDragEventsOnColumn(column){
    column.addEventListener("dragenter",(e)=>{
        e.preventDefault();
        column.classList.add("hover-over");
    })
    column.addEventListener("dragleave",(e)=>{
        e.preventDefault();
        column.classList.remove("hover-over");
    })
    column.addEventListener("dragover",(e)=>{
        e.preventDefault();
    })
    column.addEventListener("drop",(e)=>{
        e.preventDefault();
        
        column.appendChild(draggedItem);
        column.classList.remove("hover-over");
        // columns.forEach(col=>{
        //     const tasks=col.querySelectorAll(".task");
        //     const count=col.querySelector(".right");
             
        //     tasksdata[col.id]=Array.from(tasks).map(t => {
        //          return{
        //             title:t.querySelector("h2").innerText,
        //             description:t.querySelector("p").innerText
        //          }
        //     })
        //     localStorage.setItem("tasks",JSON.stringify(tasksdata));

        //     count.innerText=tasks.length;
        // })
        updatetaskcount();

        // columns.forEach(col=>{
        //     const tasks=col.querySelectorAll(".task");
        //     const count=col.querySelector(".right");

        //     count.innerText=tasks.length;
        // })

        
    })
}
addDragEventsOnColumn(todo);
addDragEventsOnColumn(progress);
addDragEventsOnColumn(done);

const toggleModalButton=document.querySelector("#toggle-modal");
const modal=document.querySelector(".modal");
const modalbg=document.querySelector(".modal .bg");
const addtaskbtn=document.querySelector("#add-new-task");

toggleModalButton.addEventListener("click",()=>{
    modal.classList.toggle("active");
})

modalbg.addEventListener("click",()=>{
      modal.classList.remove("active");
})

addtaskbtn.addEventListener("click",()=>{
    const taskTitle = document.querySelector("#add-task-title").value;
    const taskDesc = document.querySelector("#add-task-desc").value;
     
    addtask(taskTitle,taskDesc,todo);
    
    // const div=document.createElement("div");
    // div.classList.add("task");
    // div.setAttribute("draggable" ,"true");
    // div.innerHTML=`<h2>${taskTitle}</h2>
    //               <p>${taskDesc}</p>
    //               <button>delete</button>
    // `
    // todo.appendChild(div);
    // columns.forEach(col=>{
    //         const tasks=col.querySelectorAll(".task");
    //         const count=col.querySelector(".right");
             
    //         tasksdata[col.id]=Array.from(tasks).map(t => {
    //              return{
    //                 title:t.querySelector("h2").innerText,
    //                 description:t.querySelector("p").innerText
    //              }
    //         })
    //         localStorage.setItem("tasks",JSON.stringify(tasksdata));

    //         count.innerText=tasks.length;
    //     })
    updatetaskcount();
    // div.addEventListener("drag",()=>{
    //     draggedItem=div;
    // })
    modal.classList.remove("active");
    document.querySelector("#add-task-title").value="";
    document.querySelector("#add-task-desc").value="";

})