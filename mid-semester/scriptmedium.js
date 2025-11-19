$(document).ready(function(){

    function randomNum(min, max){
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    function checkAns(tabel, soal, btn, input, row, ans, row_2){
        btn.addEventListener('click', function(){
            let jawaban = input.value;
            row_2.removeChild(row_2.lastElementChild);
            row.removeChild(row.lastElementChild);
            if (jawaban == ans){
                row.appendChild(document.createTextNode('benar!'));
            }else{
                row.appendChild(document.createTextNode('salah!'));
            }
            input.setAttribute('readOnly', 'true');
            
            let td_2 = document.createElement('td');
            td_2.textContent = '';
            let td1_2 = document.createElement('td');
            td1_2.textContent = soal;
            let td2_2 = document.createElement('td');
            td2_2.textContent = '=';
            let td3_2 = document.createElement('td');
            td3_2.textContent = ans;
            row_2.appendChild(td_2);
            row_2.appendChild(td1_2);
            row_2.appendChild(td2_2);
            row_2.appendChild(td3_2);
            tabel.appendChild(row_2);
        });
    };

});