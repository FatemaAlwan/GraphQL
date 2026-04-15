    let upAmount = 0;
    let downAmount = 0;
    let transactions = [];


function loadData() {

    const token = localStorage.getItem('token');

    if (!token) {
        window.location.href = 'index.html';
        return;
    }

    fetch('https://learn.reboot01.com/api/graphql-engine/v1/graphql', {
        method: 'POST',
        headers: {
            'Authorization': 'Bearer ' + token,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            query: `{
                user {
                    id
                    login
                    email
                }
                transaction(where: { type: { _eq: "xp" } }) {
                    amount
                    createdAt
                    path
                }
                transaction_aggregate(where: { type: { _eq: "xp" } }) {
                    aggregate {
                        sum {
                            amount
                        }
                    }
                }
                    upAudits: transaction_aggregate(where: { type: { _eq: "up" } }) {
                aggregate {
                    sum {
                     amount
                }
        }
        }
                downAudits: transaction_aggregate(where: { type: { _eq: "down" } }) {
                    aggregate {
                        sum {
                      amount
                 }
        }
        }
            }`
        })
    })
    .then(function(response) {    
        return response.json();
    })
    .then(function(result) {
        const user = result.data.user[0];
        transactions = result.data.transaction;
        const totalXP = result.data.transaction_aggregate.aggregate.sum.amount;
        drawXpGraph(transactions)
        upAmount = result.data.upAudits.aggregate.sum.amount;
            console.log('Up:', upAmount);

        downAmount = result.data.downAudits.aggregate.sum.amount;
            console.log('Down:', downAmount);

            drawAuditGraph(upAmount, downAmount);

        const ratio = (upAmount / downAmount).toFixed(1);
            console.log('Ratio:', ratio);

        document.getElementById('display-login').textContent = user.login;
        document.getElementById('display-name').textContent = user.login;
        document.getElementById('display-email').textContent = user.email;
        document.getElementById('display-id').textContent = user.id;
        document.getElementById('display-xp').textContent = (totalXP / 1000).toFixed(0) + ' kB';    })
    .catch(function(error) {
        console.log('Error:', error);
    });


}

function logout() {
    localStorage.removeItem('token');
    window.location.href = 'index.html';
}

loadData();


document.querySelector('.toggle-theme').addEventListener('click', function() {
    console.log('button clicked');
    console.log('upAmount:', upAmount);
    console.log('transactions length:', transactions.length);
    setTimeout(function() {
        drawAuditGraph(upAmount, downAmount);
        drawXpGraph(transactions);
    }, 50);
});