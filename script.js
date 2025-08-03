//chapter 14 - 16
//Question:01
 var studentNames = []
 
 //Question:02
  var studentNames = [];

   //Question:03
   var string = ["abc" , "xyz"];

   //Question:04
    var number = [1 , 2 , 3 , 4 , 5 , 6];

       //Question:05
        var boolean = [true, false];
        
           //Question:06
            var mixed_array = ["a", 1 , true , "b", 2, false];

            //Question:7
 var qualifications = ["","SSC" , "HSC" , "BSC" ,"BS" , "BCOM", "MS" , "M.Phill" ,"PhD"];
 for(var i = 1; i<=qualifications.length-1; i++){
     document.writeln(i + ")" + qualifications[i] + "<br>");
/}


//Question:08
var student_names = ["Aliyana", "Ali", "Ahmed"];
 var marks = [320, 230, 480];
 var percentage = ["64%" ,"46%", "96%"];

 for(var i= 0; i< student_names.length; i++){
    document.writeln(`
        Score of ${student_names[i]} is ${marks[i]}. Percentage ${percentage[i]}<br>`);
}

//Question:09
var colors_name = ["red" , "blue", "yellow" , "green" ,"orange"];
 for(var i = 0; i < colors_name.length; i++){
  consol.log(colors_name[i]);
 }
//--a
 colors_name.unshift(add_color_beginning);
 for(var i = 0; i < colors_name.length; i++){
    consol.log(colors_name[i]);
}

//--b 
 colors_name.push(add_color_end);
 for(var i = 0; i < colors_name.length; i++){
consol.log(colors_name[i]);
 }

//--c
 var add_more_color_beginning1 = prompt("Enter the color you want to add to the beginning");
 var add_more_color_beginning2 = prompt("Enter the color you want to add to the beginning");

 colors_name.unshift(add_more_color_beginning1);
 colors_name.unshift(add_more_color_beginning2);

 for(var i = 0; i < colors_name.length; i++){
   consol.log(colors_name[i]);
 }

//--d
colors_name.shift()
 consol.log(colors_name);

//--e

 colors_name.pop()
 consol.log(colors_name);

//Question:11
 var cities = ["Karachi", "Lahore", "Quetta", "Peshawar" , "Faisalabad" ,"Islamabad"];
var selectedCities = cities.slice(1, 4); 
 consol.log(`Cities : ${ cities} <br>`);
consol.log(`Selected Cities :${selectedCities}`);

//Question:12
 var string  = ["This", "is", "my", "cat"];
 var singleString = string.slice(" ");
consol.log(`Array: <br> ${string} <br>
    String: <br> ${singleString}`);

    //Question:14
 var devices = ["keyboard", "mouse", "printer", "monitor"];
 var myvar = "Out";
for(var i = 0; i < devices.length; i++){
    consol.log(`${myvar}<br>
        ${devices[i]}<br>`);
 }

 //question:14
 var devices = ["keyboard", "mouse", "printer", "monitor"];
 var myvar = "Out";
for(var i = 0; i < devices.length; i++){
    consol.log(`${myvar}<br>
        ${devices[i]}<br>`);
 }





        