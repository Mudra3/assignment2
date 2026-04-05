function reverseString() {
    const input = document.getElementById("reverseInput").value;
    const reversed = input.split("").reverse().join("");
    document.getElementById("reverseResult").innerText = reversed;
}

function checkPalindrome() {
    const input = document.getElementById("palindromeInput").value;
    const reversed = input.split("").reverse().join("");
    
    // Convert both to lowercase so "Radar" works
    if (input.toLowerCase() === reversed.toLowerCase() && input !== "") {
        document.getElementById("palindromeResult").innerText = "It's a palindrome.";
    } else {
        document.getElementById("palindromeResult").innerText = "It's not a palindrome";
    }
}

function calculateTotal() {
    // Make sure these IDs match your <input id="..."> exactly!
    const total = parseFloat(document.getElementById("total").value);
    const tipPercent = parseFloat(document.getElementById("tip").value);

    if (isNaN(total) || isNaN(tipPercent)) {
        document.getElementById("totalResult").innerText = "Please enter valid numbers";
        return;
    }

    const tipAmount = total * (tipPercent / 100);
    const subtotal = total + tipAmount;
    document.getElementById("totalResult").innerText = "Total: $" + subtotal.toFixed(2);
}

