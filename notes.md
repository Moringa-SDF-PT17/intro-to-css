# Intro To CSS

## Agenda

1. CSS Architecture
2. Selectors, Cascade & Specificity
3. Typography, Colors & Visual Hierachy
4. Box Model

## CSS Architecture

CSS - Styling language used to format web documents.

Cascading StyleSheet

1. Inline CSS => Provided as an attribute to a HTML element
2. Internal CSS => Provide as a HTML element of its own.
3. External CSS => Separate .css file.

## Selectors

Selector - A means of identifying an element in a web page.

Browser resolves conflicts in declaration using this order:

1. Specificity Weight wins:

    a. Inline Styles
    b. ID Selector
    c. attribute, pseudo-class selectors
    d. Class
    e. Element & pseudo-element selectors

2. Tie Breaker (Source Order)

## Typography, Colors, CSS Units & Visual Hierachy

Absolute Units - Measurements that are defined in fixed values
Relative Units - Measurements that scale proportionally across the interface

 - px (pixels) => represents a single box of light on a screen (Absolute)
 - rem (Root EM) => size relative to the root. ( 1rem = 16px ) , font size;padding;margin (relative)
 - % (Percentage) => size relative to parent container. (relative)

#### Colors

- color name - usually in lowercase (Not fully reliable if you are looking to explore a wide range of colors)
- Hexadecimal code - (Combination of A - F & 0 - 9)
- RGB / RGBA -
- *HSL (Hue, Saturation, Lightness)

## Box Model

Every element on the HTML document is a rectangular box:

1. Content - The text, image, or child elements
2. Padding - Transparent breathing room within/inside the border, pushing content inward
3. Border - The visible frame around the content and padding.
4. Margin - Transparent outer spacing separating this box from neighboring elements/boxes

### Types of Box Models

Indicate how an element's total width and height are calculated

1. content-box -> default

    Applies dimensions only to the inner content area

2. border-box

    Applies dimensions to the inner content area plus padding and border

