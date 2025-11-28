
class TreeNode { // creamos las clases de nodo, cada nodo recibe un valor,
    constructor (val){
        this.val =val;
        this.left = null;//creamos los elaces dobles
        this.right= null;

    }
}

class Tree { 
    constructor(){
        this.root = null; // el equivalente a this.primero
    }
    build(str){
        let expr = this.convertArray(str);// Convertimos el string recibido a array llamando la funcion
        let i = 0;
        while (i < expr.length){
            if (expr[i].val === "*" || expr[i].val === "/"){//busca las multiplicaciones o divisiones
            let node = expr[i]; // guarda el signo
            node.left = expr[i - 1]; // guarda el numero anterior
            node.right = expr[i + 1]; // guarda el numero siguiente
            this.deleteItem(expr, i - 1); // Borra izqq
            this.deleteItem(expr, i - 1); // Borra el signo
            this.deleteItem(expr, i - 1); // Borra el numero derecho
            this.insertItem(expr, i - 1, node); // Inserta el nodo nuevo al mismo nodo pero al inicio

            } else{
                i++;*
            }
        }
        let  j = 0; 
        while (j <expr.length){
            if (expr[j].val ==="+" ||expr[j].val=== "-"){
                let node = expr[j];
                node.left = expr[j - 1];
                node.right = expr[j + 1];
                this.deleteItem(expr, j-1);
                this.deleteItem(expr, j-1);
                this.deleteItem(expr, j-1);
                this.insertItem(expr, j-1,node);
            } else{
                j++;
            }
        }
        this.root = expr[0]; // el ultimo elemento que queda del ciclo queda como la raiz 
        return this.root;
    }

    preOrder(node){ // devuelve en preorder
        if (!node){// si no existe el nodo regresa cadena vacia
            return "";
        }
        let leftStr = this.preOrder(node.left);
        let rightStr = this.preOrder(node.right);
        return node.val + " " + leftStr + rightStr;
    }
    postOrder(node){
        if (!node){
            return "";
        }
        let leftStr = this.postOrder(node.left);
        let rightStr = this.postOrder(node.right);
        return leftStr+ rightStr+ node.val+" ";
    }

    resolvePre(preOrderStr){
        let pre =this.convertArray(preOrderStr);
        let array= [];
        while (pre.length > 0) {
            let current = pre.pop(); 
            let val = current.val

            if (this.isDigit(val)){// si es un digito lo guarda en el array
                array.push(parseFloat(val));
            } else { // si es operador guarda los 2 ultimos en la variable y borra del array
                let a = array.pop();
                let b = array.pop();
                let result = this.calculate(a, b, val);// guarda el resultado despues de calcularlo
                array.push(result);
            }
        }
        return array[0];
    }
    resolvePost(postOrderStr){
        let post = this.convertArray(postOrderStr);
        let array = [];
        for (let i = 0; i < post.length; i++){
            let symbol = post[i];
            let val = symbol.val

            if (this.isDigit(val)) {// si es un digito lo guarda en el array
                array.push(parseFloat(val));
            } else{  // si es operador guarda los 2 ultimos
                let b = array.pop();
                let a = array.pop();
                let result = this.calculate(a, b, val);// guarda el resultado despues de calcularlo
                array.push(result);
            }
        }
        return array[0];
    }

    convertArray(str){//recibe una string y la convierte en array
        let array = [];
        for (let i = 0; i < str.length; i++){
            if (str[i] !== " ") { 
                array.push(new TreeNode(str[i]));
            }
        }
        return array;
    }
    deleteItem(array, index){ // recorre y elimina
        for (let i= index;i < array.length- 1;i++){
            array[i]= array[i+ 1];
        }
        array.pop();
    }
    insertItem(array, index, value){ // recorre e inserta
        if(array.length > 0) {
            array.push(array[array.length -1]);
        } else {
            array.push(value);
            return;
        }
        for (let i=array.length- 2; i > index; i--){
            array[i] =array[i- 1];
        }
        array[index]= value;
    }
    isDigit(char) {
        return char>= 0 &&char <= 9;// un solo "=" para que sea cadena o numero la comparacion
    }
    calculate(a, b, operator){
        const num1 = parseFloat(a);// convierte el texto a numero
        const num2 = parseFloat(b);
        if (operator == '+') return num1 + num2;
        if (operator == '-') return num1 - num2;
        if (operator == '*') return num1 * num2;
        if (operator == '/') return num1 / num2;
        return 0;// si no es ningun operador valido retorna 0 
    }
}