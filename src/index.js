 const display = document.getElementById("display");


        function clearDisplay() {
            display.value = ""
        }

        function deleteLast() {
            display.value = display.value.slice(0,-1)
        }

        function appendValue(value) {
            display.value = display.value + value;
        }

        function calculate(){
            try {
                let expression = display.value.replace(/x/g, "*").replace(/÷/g, "/"
                )
                display.value = eval(expression);
            } catch (error) {
                console.log(error)
                display.value = error.message || "Math Error";
            }
        }
