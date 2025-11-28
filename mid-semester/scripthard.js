$(document).ready(function(){

    var score = 0;

    function randomNum(min, max){
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    function soalHard(){
        var table_soal = document.getElementById("tabel_soal");
        var tabel = document.createElement('table');
        tabel.id = "hard";

        var tr = document.createElement('tr');
        var heading = document.createElement('th');
        heading.id = 'hard_heading';
        heading.textContent = 'Hard Level';
        heading.colSpan = '5';
        tr.appendChild(heading);
        tabel.appendChild(tr);
        for(let i = 1; i <= 10; i++){
            let operator = ['+', '-', '×', '÷'];
            var op1 = randomNum(0, 3);
            var operator1 = operator[op1];
            operator.splice(op1, 1);
            var op2 = randomNum(0, 2);
            var operator2 = operator[op2];
            operator.splice(op2, 1);
            var op3 = randomNum(0, 1);
            var operator3 = operator[op3];
            operator.splice(op3, 1);
            var operator4 = operator[0];

            if(operator1 == '÷'){
                var number6 = randomNum(2, 100);
                var number2 = randomNum(2, 100);
                var number1 = number6 * number2;
                var number3 = randomNum(2, 100);
                var number4 = randomNum(2, 100);
                var number5 = randomNum(2, 100);
                var ans = `${number6} ${operator2} ${number3} ${operator3} ${number4} ${operator4} ${number5}`;
                ans = ans.replace(/÷/g, '/').replace(/×/g, '*');
                ans = eval(ans);
            }else if(operator2 == '÷'){
                var number6 = randomNum(2, 100);
                var number3 = randomNum(2, 100);
                var number2 = number6 * number3;
                var number1 = randomNum(2, 100);
                var number4 = randomNum(2, 100);
                var number5 = randomNum(2, 100);
                var ans = `${number1} ${operator1} ${number6} ${operator3} ${number4} ${operator4} ${number5}`;
                ans = ans.replace(/÷/g, '/').replace(/×/g, '*');
                ans = eval(ans);
            }else if(operator3 == '÷'){
                var number6 = randomNum(2, 100);
                var number4 = randomNum(2, 100);
                var number3 = number6 * number4;
                var number1 = randomNum(2, 100);
                var number2 = randomNum(2, 100);
                var number5 = randomNum(2, 100);
                var ans = `${number1} ${operator1} ${number2} ${operator2} ${number6} ${operator4} ${number5}`;
                ans = ans.replace(/÷/g, '/').replace(/×/g, '*');
                ans = eval(ans);
            }else if(operator4 == '÷'){
                var number6 = randomNum(2, 100);
                var number5 = randomNum(2, 100);
                var number4 = number6 * number5;
                var number1 = randomNum(2, 100);
                var number2 = randomNum(2, 100);
                var number3 = randomNum(2, 100);
                var ans = `${number1} ${operator1} ${number2} ${operator2} ${number3} ${operator3} ${number6}`;
                ans = ans.replace(/÷/g, '/').replace(/×/g, '*');
                ans = eval(ans);
            }

            let soal = `${number1} ${operator1} ${number2} ${operator2} ${number3} ${operator3} ${number4} ${operator4} ${number5}`;
        
            let row = document.createElement('tr');
            let td = document.createElement('td');
            td.textContent = `${i}. `;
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

        function soalHard2(){
        var table_soal = document.getElementById("tabel_soal");
        var tabel = document.createElement('table');
        tabel.id = "hard2";

        var tr = document.createElement('tr');
        var heading = document.createElement('th');
        heading.id = 'hard_heading';
        heading.textContent = 'Hard Level';
        heading.colSpan = '5';
        tr.appendChild(heading);
        tabel.appendChild(tr);
        for(let i = 11; i <= 20; i++){
            let operator = ['+', '-', '×', '÷'];
            var op1 = randomNum(0, 3);
            var operator1 = operator[op1];
            operator.splice(op1, 1);
            var op2 = randomNum(0, 2);
            var operator2 = operator[op2];
            operator.splice(op2, 1);
            var op3 = randomNum(0, 1);
            var operator3 = operator[op3];
            operator.splice(op3, 1);
            var operator4 = operator[0];

            if(operator1 == '÷'){
                var number6 = randomNum(2, 100);
                var number2 = randomNum(2, 100);
                var number1 = number6 * number2;
                var number3 = randomNum(2, 100);
                var number4 = randomNum(2, 100);
                var number5 = randomNum(2, 100);
                var ans = `${number6} ${operator2} ${number3} ${operator3} ${number4} ${operator4} ${number5}`;
                ans = ans.replace(/÷/g, '/').replace(/×/g, '*');
                ans = eval(ans);
            }else if(operator2 == '÷'){
                var number6 = randomNum(2, 100);
                var number3 = randomNum(2, 100);
                var number2 = number6 * number3;
                var number1 = randomNum(2, 100);
                var number4 = randomNum(2, 100);
                var number5 = randomNum(2, 100);
                var ans = `${number1} ${operator1} ${number6} ${operator3} ${number4} ${operator4} ${number5}`;
                ans = ans.replace(/÷/g, '/').replace(/×/g, '*');
                ans = eval(ans);
            }else if(operator3 == '÷'){
                var number6 = randomNum(2, 100);
                var number4 = randomNum(2, 100);
                var number3 = number6 * number4;
                var number1 = randomNum(2, 100);
                var number2 = randomNum(2, 100);
                var number5 = randomNum(2, 100);
                var ans = `${number1} ${operator1} ${number2} ${operator2} ${number6} ${operator4} ${number5}`;
                ans = ans.replace(/÷/g, '/').replace(/×/g, '*');
                ans = eval(ans);
            }else if(operator4 == '÷'){
                var number6 = randomNum(2, 100);
                var number5 = randomNum(2, 100);
                var number4 = number6 * number5;
                var number1 = randomNum(2, 100);
                var number2 = randomNum(2, 100);
                var number3 = randomNum(2, 100);
                var ans = `${number1} ${operator1} ${number2} ${operator2} ${number3} ${operator3} ${number6}`;
                ans = ans.replace(/÷/g, '/').replace(/×/g, '*');
                ans = eval(ans);
            }

            let soal = `${number1} ${operator1} ${number2} ${operator2} ${number3} ${operator3} ${number4} ${operator4} ${number5}`;
        
            let row = document.createElement('tr');
            let td = document.createElement('td');
            td.textContent = `${i}. `;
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
            row.insertAdjacentElement('afterend', row_2);
        });
    };

    soalHard();
    soalHard2();
});