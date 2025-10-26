/*  HTML Elements */
var siteNameInput = document.querySelector("#siteName");
var siteURLInput = document.querySelector("#siteURL");
var deleteButton = document.querySelector("#delete");
var tableContentOutput = document.querySelector("#tableContent");

/* App Variables */

var nameRegex=/^[A-Za-z0-9][A-Za-z0-9 ]{1,}[A-Za-z0-9]$/
var urlRegex = /^(https?:\/\/)?(www\.)?[-a-zA-Z0-9@:%._+~#=]{2,256}\.[a-z]{2,6}\b([-a-zA-Z0-9@:%_+.~#?&//=]*)$/i;


var rowList = JSON.parse(localStorage.getItem("rowList")) || [];
displayAll();

/* Functions */

function addRow() {
  var isValid =
  validate(nameRegex,siteNameInput)&&validate(urlRegex,siteURLInput);
if(isValid==true){
 var row = {
    indexName: siteNameInput.value,
    siteUrl: siteURLInput.value,
  };
  rowList.push(row);

  localStorage.setItem("rowList", JSON.stringify(rowList));

  displayContent(rowList.length - 1);

  siteNameInput.classList.remove("is-valid");
    siteURLInput.classList.remove("is-valid");
}
else{
Swal.fire({
  title: `<p class="mt-4 fw-bold">Site Name or URL is not valid</p>`,
  html: `
    <p class="text-start"><i class="siteColor fa-solid fa-circle-arrow-right pe-2 "></i>Site name must contain at least 3 characters</p>
    <p class="text-start"><i class="fa-solid fa-circle-arrow-right pe-2 siteColor"></i>Site URL must be a valid one</p>
  `,
  
  showCloseButton: true,
  confirmButtonText: 'OK',
  confirmButtonColor: '#dc5435ff',
  customClass: {
    popup: 'rounded-4 shadow-lg'
  }
});

}
 
}
function displayContent(index) {
  var rowMarkup = `<tr>
   <th class="indexContent"> ${index+1}</th>
            <th class="websiteNameContent">${rowList[index].indexName}</th>
            <th class="visitButton"> <button type="button" class="visit text-white"><i class="fa-solid fa-eye pe-4"></i><a class="text-white" target="blank" href="${rowList[index].siteUrl}">Visit</a></button></th>
            <th class="deleteButton"><button id="delete" class="delete text-white" onclick="deleteRow(${index})"><i class="fa-solid fa-trash pe-2"></i>Delete</button></th>
</tr>`;
  tableContentOutput.innerHTML += rowMarkup;
}
function displayAll() {
  for (var i = 0; i < rowList.length; i++) {
    displayContent(i);
  }
}

function clearInput() {
  siteName.value = "";
  siteURL.value = "";
}

function deleteRow(index) {
  rowList.splice(index, 1);
  localStorage.setItem("rowList", JSON.stringify(rowList));
  tableContentOutput.innerHTML = "";
  displayAll();
}
function validate(regex,input){
  if(regex.test(input.value))
  { 
   input.classList.add("is-valid");
    input.classList.remove("is-invalid");
    return true
  }
  else
     {input.classList.add("is-invalid");
      input.classList.remove("is-valid");
      return false
     }
    
}