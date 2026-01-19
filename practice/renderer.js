const information = document.getElementById('info')
information.innerText = `This app is using Chrome (v${versions.chrome()}), Node.js (v${versions.node()})and Electron (v${versions.electron()})`

const func = async () => {
  const response = await versions.ping()
  console.log(response) // prints out 'pong'
}

func()

const hello = async ()=>{
  const response = await versions.name();
  const ele = document.getElementById('name');
  ele.innerText = response;
}
const button =document.getElementById("btn");
button.addEventListener("click",()=>{
  hello();
})




document.getElementById('reset-to-system').addEventListener('click', async () => {
  await window.darkMode.system()
  document.getElementById('theme-source').innerHTML = 'System'
})