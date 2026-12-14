# Introduction to JavaScript

## Agenda

0. Origin of JavaScript
1. Role & Execution of JavaScript
2. Variables, Data Types & Operators
3. Control Flow

## Variables, Data Types & Operators

variable - named container for storing data.

variable ==> Changing

### Rules for naming variables

1. Unique (in scope)
2. Cannot start with a number
3. can only contain alphanumerics and _ (no other special characters are allowed) TODO: Why no other special characters?
4. Can not be a javascript reserved name.

### Naming Conventions

1. Camel Case => areYouHere
2. Lower => areyouhere
3. Upper => AREYOUHERE
4. Sentence => Areyouhere
5. Title (Pascal) => AreYouHere
6. Snake Case => are_you_here
7. SCREAMING SNAKE CASE => ARE_YOU_HERE

== Not used in JS
8. kebab case => are-you-here
9. dot case => are.you.here
10. Train Case => Are-You-Here


### Types of Variables

1. constants -> Variables that have fixed values {const}
2. scoped -> variables that can vary in value; usually enforces them under their scope (area of operation) {let}
3. unscoped -> variables that can vary in value; not usually enforced under any scope (area of operation) {var}


Stacktrace -> Detailed printout of events called within an app leading to an error.

### Data Types

Data - unprocessed information
Type - the way of doing something / being something

Data Type = A form in which information is represented in a computer program

1. Number - Whole numbers (Integer) / Fractional--Floating Points (Floats)
2. Text/Alphanumeric - String
3. Binary - Booleans (true/false)
4. Non-values - undefined / null

### Operators

1. Arithmetic Operators = They support arithmetic calculations (add, subtract, divide, multiply, modulo/remainder)

2. Comparison Operators 

    a. Equality/Inequality = They compare the values of different variables. (Strict -> value and type, Loose -> value)

    b. Greater/Less = Compare if a value exceeds/is below another

    c. Greater or Equal / Less or Equal

3. Assignment Operator - Give values to variables
4. Logical Operators - Used to make logical decisions based on boolean values

    a. AND (&&) - Evaluates to true if and only if both boolean values evaluate to true

    b. OR (||) - Evaluates to true when either condition is true

## Control Flow

- Structures that determine/regulate how code is executed by the interpreter

### Examples

1. if - else
2. switch - check through multiple possible options

Structures we use for repetitive work
3. while
4. for

