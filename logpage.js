
document.addEventListener('DOMContentLoaded', function () {

    function getTabFormPairs() {
        const tabSets = document.querySelectorAll('.toggle-tabs');
        const pairs = [];
        tabSets.forEach(tabSet => {
            const tabs = tabSet.querySelectorAll('.toggle-tab');
            const formContent = tabSet.closest('.form-content');
            const allForms = Array.from(document.querySelectorAll('.form-content'));
            const otherForm = allForms.find(f => f !== formContent);
            let signInTab, signUpTab;
            tabs.forEach(tab => {
                if (tab.textContent.trim().toLowerCase() === 'sign in') signInTab = tab;
                if (tab.textContent.trim().toLowerCase() === 'sign up') signUpTab = tab;
            });
            if (signInTab && signUpTab && formContent && otherForm) {
                pairs.push({
                    signInTab,
                    signUpTab,
                    signInForm: document.getElementById('signInForm'),
                    signUpForm: document.getElementById('signUpForm')
                });
            }
        });
        return pairs;
    }

    function activateSignIn() {
        document.getElementById('signInForm').classList.add('active');
        document.getElementById('signUpForm').classList.remove('active');
        getTabFormPairs().forEach(pair => {
            pair.signInTab.classList.add('active');
            pair.signUpTab.classList.remove('active');
        });
    }
    function activateSignUp() {
        document.getElementById('signUpForm').classList.add('active');
        document.getElementById('signInForm').classList.remove('active');
        getTabFormPairs().forEach(pair => {
            pair.signUpTab.classList.add('active');
            pair.signInTab.classList.remove('active');
        });
    }
    getTabFormPairs().forEach(pair => {
        pair.signInTab.addEventListener('click', activateSignIn);
        pair.signUpTab.addEventListener('click', activateSignUp);
    });

    activateSignIn();
});