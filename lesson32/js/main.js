function validation(){
    var name = document.getElementById("name").value;
    var valid_name_regex = /^[A-Za_z]+$/;

    var age = document.getElementById("age").value;
    var valid_age_regex = /^[0_9]+$/;

    var city = document.getElementById("city").value;

    if(!(name.match(valid_name_regex))|| !(age.match(valid_age_regex)) || (city == "")){
        if(!(name.match(valid_name_regex))){
            document.getElementById("name-error").style.visibility = "visible";
            document.getElementById("name").style.borderColor = "red";
        }else{
            document.getElementById("name-error").style.visibility = "hidden";
            document.getElementById("name").style.borderColor = "black";
        }

        if(!(age.match(valid_age_regex))){
            document.getElementById("age-error").style.visibility = "visible";
            document.getElementById("age").style.borderColor = "red";
        }else{
            document.getElementById("age-error").style.visibility = "hidden";
            document.getElementById("age").style.borderColor = "black";
        }

        if(city == ""){
            document.getElementById("city-error").style.visibility = "visible";
            document.getElementById("city").style.borderColor = "red";
        }else{
            document.getElementById("city-error").style.visibility = "hidden";
            document.getElementById("city").style.borderColor = "black";
        }

        return false
    }else{
        document.getElementById("name-error").style.visibility = "hidden";
        document.getElementById("name").style.borderColor = "black";
        document.getElementById("age-error").style.visibility = "hidden";
        document.getElementById("age").style.borderColor = "black";
        document.getElementById("city-error").style.visibility = "hidden";
        document.getElementById("city").style.borderColor = "black";    
        return true    
    }
}
var text = "The best school in the world is Digjital School ";
var result = text.search(/Digjital School/);
document.getElementById("result1").innerHTML=result;



var text = "The best school in the world is Digjital School ";
var result = text.search(/Digjital School/,"another School");
document.getElementById("result2").innerHTML=result;


var text = "abcdef";
var regex = new RegExp('abc');
document.getElementById("result3").innerHTML=regex.test(regex);


var text = "My school is the best school";
var regex = /school/g;
document.getElementById("result4").innerHTML=text.match(regex);

var text = "The best school in the world is Digjital School ";
regex = /i/g;
document.getElementById("result5").innerHTML=text.match(regex);

var text = "The best school in the world is Digjital School ";
regex = /[abc]/g;
document.getElementById("result6").innerHTML=text.match(regex);

var text = "Digjital School is in top 10 best's schools in the world";
var regex = /[0-9]/g;
document.getElementById("result7").innerHTML=text.match(regex);

var text = "The best school in the world is Digjital School ";
var regex = (/(top|best|school)/);
document.getElementById("result8").innerHTML=text.match(regex);

var text = "100 percent";
var regex = /\d/g;
document.getElementById("result9").innerHTML=text.match(regex);

var text = "The best school in the world is Digjital School ";
var regex = /\s/g;
document.getElementById("result10").innerHTML=text.match(regex);

var text = "Heeey,how are you!"
var regex = /e+/g;
document.getElementById("result11").innerHTML=text.match(regex);

var text = "hey,hi,hiiii";
var regex = /hi?/g;
document.getElementById("result12").innerHTML=text.match(regex);

var text = "boooook mooooon";
var regex = /o{3}/g;
document.getElementById("result13").innerHTML=text.match(regex);

var text = "boooook mooon";
var regex = /o{3,5}/g;
document.getElementById("result14").innerHTML=text.match(regex);

var text = "This is the end";
var regex = /end$/g;
document.getElementById("result15").innerHTML=text.match(regex);

var text = "cat is the best in the world";
var regex = /^cat/g;
document.getElementById("result16").innerHTML=text.match(regex);
