const address_name = Math.random().toString();

describe('My first test', () => {
    let pretest = () => {
        cy.on('uncaught:exception', (err, runnable) => { return false; });
        cy.visit('https://demo.app.stack-it.ru/fl/');     
        cy.get('#VInput71').type('DEMOWEB');
        cy.get('#VInput75').type('awdrgy');
        cy.get('span.v-btn__content').contains('Войти').click();
        cy.wait(3000).then(
            () => {
                if (!cy.get('[data-cy="stack-yes-no"]').its('length') > 0) {
                    cy.get('[data-cy="stack-yes-no"] [data-cy="btn-yes"]').contains('Да').click();
                }
                cy.get('[data-test-id="Адресный фонд"]').click();
                cy.get('[data-test-id="Адреса проживающих"]').click();
            }
        );
    };

    it('create address', () => {
        pretest();
        //
        // create address
        cy.get('[data-cy="btn-add"]').click();
        cy.get('[data-cy="stack-menu-list-item"]').contains('Район').click();
        cy.get('[data-test-id="Название района"]').type(address_name);
        cy.get('[data-cy="btn-save"]').click();
        cy.get('.v-data-table__wrapper tr td div').contains(address_name).should('exist');
        cy.visit('https://demo.app.stack-it.ru/fl/accounts');
        cy.get('.v-data-table__wrapper tr td div').contains(address_name).should('exist');
    });

    /*it('delete address', () => {
        cy.on('uncaught:exception', (err, runnable) => { return false; });
        cy.visit('https://demo.app.stack-it.ru/fl/');     
        cy.get('#VInput71').type('DEMOWEB');
        cy.get('#VInput75').type('awdrgy');
        cy.get('span.v-btn__content').contains('Войти').click();
        if (!cy.get('[data-test-id="stack-yes-no"]').should('not.exist')) {
            cy.get('[data-test-id="stack-yes-no"] [data-cy="btn-yes"]').contains('Да').click();
        }
        cy.get('[data-test-id="Адресный фонд"]').click();
        cy.get('[data-test-id="Адреса проживающих"]').click();
        //
        // create address
        cy.get('.v-data-table__wrapper tr td div').contains(address_name).should('exist');
    });*/
})