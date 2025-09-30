class Cliente {
    constructor(nome, email, telefone) {
        this.nome = nome;
        this.email = email;
        this.telefone = telefone;
    }

    mostrarDados() {
        console.log(`Cliente: ${this.nome}`);
        console.log(`Email: ${this.email}`);
        console.log(`Telefone: ${this.telefone}`);
    }
}

class Cadastro {
    constructor() {
        this.clientes = [];
    }

    adicionarCliente(cliente) {
        this.clientes.push(cliente);
        console.log(`Cliente ${cliente.nome} adicionado com sucesso!`);
    }

    listarClientes() {
        console.log("\nLista de Clientes:");
        this.clientes.forEach((cliente, index) => {
            console.log(`${index + 1}. ${cliente.nome} - ${cliente.email} - ${cliente.telefone}`);
        });
    }

    buscarClientePorEmail(email) {
        const cliente = this.clientes.find(c => c.email === email);
        if (cliente) {
            console.log("\nCliente encontrado:");
            cliente.mostrarDados();
        } else {
            console.log(`\nCliente com email "${email}" não encontrado.`);
        }
    }
}
