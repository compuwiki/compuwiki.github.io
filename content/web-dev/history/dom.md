---
title: Document Object Model (DOM)
---

Every time a page changes without reloading, something is editing a tree in your browser's memory. That tree is the DOM.

## A tree of objects

The **Document Object Model** (DOM) is a programming interface for HTML and XML documents. Your browser reads the page and builds a tree from it: each element, piece of text, image, link or form becomes a **node**.

Every node is an object with properties and methods, so your code can read it and change it.

## Why you care

JavaScript walks this tree to react to what you do: change a heading's text, add an item to a list, hide a menu.

```js
document.querySelector("h1").textContent = "Hello, tree"
```

Try it in your browser's developer console on any page with a heading. Reload and it's gone: you only changed your own copy.

## References

- [Document Object Model (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model)
