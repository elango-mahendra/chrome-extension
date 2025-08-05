const inputEl = document.getElementById("input-el");
const inputbtn = document.getElementById("name-btn");
const deletebtn = document.getElementById("delete-btn");
const ulEl = document.getElementById("unordered-list");

let savedLinks = JSON.parse(localStorage.getItem("MyLinks")) || [];
render(savedLinks);

inputbtn.addEventListener("click", function () {
  const inputName = inputEl.value.trim();
  if (!inputName) return;

  chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
    const newLink = {
      name: inputName,
      url: tabs[0].url,
      id: Date.now()
    };
    savedLinks.push(newLink);
    localStorage.setItem("MyLinks", JSON.stringify(savedLinks));
    render(savedLinks);
    inputEl.value = "";
  });
});

deletebtn.addEventListener("dblclick", function () {
  localStorage.clear();
  savedLinks = [];
  render(savedLinks);
});

function deleteById(id) {
  savedLinks = savedLinks.filter(link => link.id !== Number(id));
  localStorage.setItem("MyLinks", JSON.stringify(savedLinks));
  render(savedLinks);
}

function render(links) {
  ulEl.innerHTML = "";
  for (let i = 0; i < links.length; i++) {
    const li = document.createElement("li");

    const container=document.createElement("div");
    container.classList.add="linkNameContainer";
    container.innerHTML='<img src="link-solid.svg" alt=";)" width="15px" height="15px">'

    const a = document.createElement("a");
    a.href = links[i].url;
    a.textContent = links[i].name;
    a.target = "_blank";

    const delBtn = document.createElement("button");
    delBtn.innerHTML = `<img src="trash-solid.svg" alt="del" width="15px" height="15px">`;
    delBtn.classList.add = "linkdeleteBtn";
    delBtn.id = links[i].id;
    delBtn.addEventListener("click", function () {
      deleteById(this.id);
    });
    
    container.appendChild(a);
    li.appendChild(container);
    li.appendChild(delBtn);
    ulEl.appendChild(li);
  }
}
