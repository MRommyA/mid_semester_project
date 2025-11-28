
$(document).ready(function(){
    
    var score = 0;

    function randomNum(min, max){
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    function soalSum (){
        var table_soal = document.getElementById("tabel_soal");
        var tabel = document.createElement('table');
        tabel.id = "sum";

        var tr = document.createElement('tr');
        var heading = document.createElement('th');
        heading.id = 'penjumlahan';
        heading.textContent = 'Penjumlahan';
        heading.colSpan = '5';
        tr.appendChild(heading);
        tabel.appendChild(tr);


        for(let i = 1; i <= 5; i++){
            var number1 = randomNum(1, 50);
            var number2 = randomNum(2, 50);
            var ans = number1 + number2;
            let soal = `${number1} + ${number2}`;
        
            let row = document.createElement('tr');
            let td = document.createElement('td');
            td.textContent = `${i}.`;
            let td1 = document.createElement('td');
            td1.textContent = soal;
            let td2 = document.createElement('td');
            td2.textContent = '=';
            let td3 = document.createElement('td');
            let input = document.createElement('input');
            input.setAttribute('type', 'number');
            input.setAttribute('id', 'jawaban');
            td3.appendChild(input);
            let td4 = document.createElement('td');
            let btn = document.createElement('button');
            btn.textContent = 'Submit';
            btn.id = 'btn';
            td4.appendChild(btn);
            let row_2 = document.createElement('tr');
            let tdt = document.createElement('td');
            tdt.innerHTML = '&nbsp;';

            row.appendChild(td);
            row.appendChild(td1);
            row.appendChild(td2);
            row.appendChild(td3);
            row.appendChild(td4);
            row_2.appendChild(tdt);
            tabel.appendChild(row);
            tabel.appendChild(row_2);
            table_soal.appendChild(tabel);
            
            checkAns(soal, btn, input, row, ans, row_2);

        }
    }

    function soalSubstract (){
        var table_soal = document.getElementById("tabel_soal");
        var tabel = document.createElement('table');
        tabel.id = "sub";

        var tr = document.createElement('tr');
        var heading = document.createElement('th');
        heading.id = 'pengurangan';
        heading.textContent = 'Pengurangan';
        heading.colSpan = '5';
        tr.appendChild(heading);
        tabel.appendChild(tr);
        for(let i = 6; i <= 10; i++){
            var number1 = randomNum(2, 100);
            do{
                var number2 = randomNum(1, 99);
            }while(number2 >= number1);
            var ans = number1 - number2;
            let soal = `${number1} - ${number2}`;
        
            let row = document.createElement('tr');
            let td = document.createElement('td');
            td.textContent = `${i}.`;
            let td1 = document.createElement('td');
            td1.textContent = soal;
            let td2 = document.createElement('td');
            td2.textContent = '=';
            let td3 = document.createElement('td');
            let input = document.createElement('input');
            input.setAttribute('type', 'number');
            input.setAttribute('id', 'jawaban');
            td3.appendChild(input);
            let td4 = document.createElement('td');
            let btn = document.createElement('button');
            btn.textContent = 'Submit';
            btn.id = 'btn';
            td4.appendChild(btn);
            let row_2 = document.createElement('tr');
            let tdt = document.createElement('td');
            tdt.innerHTML = '&nbsp;';

            row.appendChild(td);
            row.appendChild(td1);
            row.appendChild(td2);
            row.appendChild(td3);
            row.appendChild(td4);
            row_2.appendChild(tdt);
            tabel.appendChild(row);
            tabel.appendChild(row_2);
            table_soal.appendChild(tabel);
            
            checkAns(soal, btn, input, row, ans, row_2);
            
        }
    }

    function soalMultiply (){
        var table_soal = document.getElementById("tabel_soal");
        var tabel = document.createElement('table');
        tabel.id = "mult";

        var tr = document.createElement('tr');
        var heading = document.createElement('th');
        heading.id = 'perkalian';
        heading.textContent = 'Perkalian';
        heading.colSpan = '5';
        tr.appendChild(heading);
        tabel.appendChild(tr);
        for(let i = 11; i <= 15; i++){
            var number1 = randomNum(1, 10);
            var number2 = randomNum(2, 10);
            var ans = number1 * number2;
            let soal = `${number1} × ${number2}`;
        
            let row = document.createElement('tr');
            let td = document.createElement('td');
            td.textContent = `${i}.`;
            let td1 = document.createElement('td');
            td1.textContent = soal;
            let td2 = document.createElement('td');
            td2.textContent = '=';
            let td3 = document.createElement('td');
            let input = document.createElement('input');
            input.setAttribute('type', 'number');
            input.setAttribute('id', 'jawaban');
            td3.appendChild(input);
            let td4 = document.createElement('td');
            let btn = document.createElement('button');
            btn.textContent = 'Submit';
            btn.id = 'btn';
            td4.appendChild(btn);
            let row_2 = document.createElement('tr');
            let tdt = document.createElement('td');
            tdt.innerHTML = '&nbsp;';

            row.appendChild(td);
            row.appendChild(td1);
            row.appendChild(td2);
            row.appendChild(td3);
            row.appendChild(td4);
            row_2.appendChild(tdt);
            tabel.appendChild(row);
            tabel.appendChild(row_2);
            table_soal.appendChild(tabel);
            
            checkAns(soal, btn, input, row, ans, row_2);

        }
    }

    function soalDivide (){
        var table_soal = document.getElementById("tabel_soal");
        var tabel = document.createElement('table');
        tabel.id = "div";

        var tr = document.createElement('tr');
        var heading = document.createElement('th');
        heading.id = 'pembagian';
        heading.textContent = 'Pembagian';
        heading.colSpan = '5';
        tr.appendChild(heading);
        tabel.appendChild(tr);
        for(let i = 16; i <= 20; i++){
            var ans = randomNum(2, 10);
            var number2 = randomNum(2, 10);
            var number1 = ans * number2;
            let soal = `${number1} ÷ ${number2}`;
        
            let row = document.createElement('tr');
            let td = document.createElement('td');
            td.textContent = `${i}.`;
            let td1 = document.createElement('td');
            td1.textContent = soal;
            let td2 = document.createElement('td');
            td2.textContent = '=';
            let td3 = document.createElement('td');
            let input = document.createElement('input');
            input.setAttribute('type', 'number');
            input.setAttribute('id', 'jawaban');
            td3.appendChild(input);
            let td4 = document.createElement('td');
            let btn = document.createElement('button');
            btn.textContent = 'Submit';
            btn.id = 'btn';
            td4.appendChild(btn);
            let row_2 = document.createElement('tr');
            let tdt = document.createElement('td');
            tdt.innerHTML = '&nbsp;';

            row.appendChild(td);
            row.appendChild(td1);
            row.appendChild(td2);
            row.appendChild(td3);
            row.appendChild(td4);
            row_2.appendChild(tdt);
            tabel.appendChild(row);
            tabel.appendChild(row_2);
            table_soal.appendChild(tabel);
            
            checkAns(soal, btn, input, row, ans, row_2);

        }
    }

    function checkAns(soal, btn, input, row, ans, row_2){
        btn.addEventListener('click', function(){
            let jawaban = input.value;
            row_2.removeChild(row_2.lastElementChild);
            row.removeChild(row.lastElementChild);
            if (jawaban == ans){
                row.appendChild(document.createTextNode('\u00A0'.repeat(4) +'✅'+ '\u00A0'.repeat(5)));
                score++;
                document.getElementById('score').textContent = `Score: ${score}/20`;
            }else{
                row.appendChild(document.createTextNode('\u00A0'.repeat(4) +'❌'+ '\u00A0'.repeat(5)));
                document.getElementById('score').textContent = `Score: ${score}/20`;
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
            let td4_2 = document.createElement('td');
            td4_2.textContent = '';
            row_2.appendChild(td_2);
            row_2.appendChild(td1_2);
            row_2.appendChild(td2_2);
            row_2.appendChild(td3_2);
            row_2.appendChild(td4_2);
            row.insertAdjacentElement("afterend", row_2);
        });
    };

    soalSum();
    soalSubstract();
    soalMultiply();
    soalDivide();

});