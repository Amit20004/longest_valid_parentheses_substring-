// Given a string containing just the characters '(' and ')', return the length of the longest valid (well-formed) parentheses substring.
// Example 1:Input: s = "(()"Output: 2Explanation: The longest valid parentheses substring is "()".
// Example 2:Input: s = ")()())"Output: 4Explanation: The longest valid parentheses substring is "()()".
// Example 3:Input: s = ""Output: 0


let str = ")((((((((";
let n = str.length;
let stack = [-1];
let maxLength = 0;
for(let i =0; i<n; i++){
    let b = str[i];
    if(b == '('){
        stack.push(i)
    }
    else
    {
        stack.pop();
        if(stack.length == 0)
        {
            stack.push(i)
        }
        else
        {
            let length = i - stack[stack.length-1];

            maxLength = Math.max(maxLength, length )
        }

    }
}

console.log(maxLength)