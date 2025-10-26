// ✅ script.js - FINAL VERSION (KUMPLETO LAHAT NG FEATURES AT AYOS)

document.addEventListener('DOMContentLoaded', () => {

    const navbar = document.querySelector('.navbar');
    const navActions = document.querySelector('.nav-actions');
    const hamburgerMenu = document.getElementById('hamburger-menu');
const navLinksContainer = document.querySelector('.nav-links-container');

    // --- SLIDER LOGIC ---
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    let slideInterval;
    function showSlide(n) { if (slides.length === 0 || dots.length === 0) return; slides.forEach(s => s.classList.remove('active')); dots.forEach(d => d.classList.remove('active')); if(slides[n]) slides[n].classList.add('active'); if(dots[n]) dots[n].classList.add('active'); }
    function nextSlide() { if (slides.length === 0) return; currentSlide = (currentSlide + 1) % slides.length; showSlide(currentSlide); }
    if (dots.length > 0) { dots.forEach(dot => { dot.addEventListener('click', () => { currentSlide = parseInt(dot.getAttribute('data-slide')); showSlide(currentSlide); clearInterval(slideInterval); slideInterval = setInterval(nextSlide, 5000); }); }); }
    function startSlider() { if (slides.length > 0) { slideInterval = setInterval(nextSlide, 5000); showSlide(0); } }
    startSlider();

    // --- MODAL ELEMENTS (Lahat ng kailangan, KUMPLETO NA) ---
    const signInModal = document.getElementById('signInModal');
    const joinNowModal = document.getElementById('joinNowModal');
    const forgotPasswordModal = document.getElementById('forgotPasswordModal');
    const customerServiceModal = document.getElementById('customerServiceModal'); 
    
    const signInForm = document.getElementById('signInForm');
    const joinNowForm = document.getElementById('joinNowForm');
    const feedbackForm = document.getElementById('feedbackForm'); 
    
    const closeSignInModal = document.getElementById('closeSignInModal');
    const closeJoinNowModal = document.getElementById('closeJoinNowModal');
    const closeForgotPasswordModal = document.getElementById('closeForgotPasswordModal');
    const closeCustomerServiceModal = document.getElementById('closeCustomerServiceModal'); 

    const showJoinNow = document.getElementById('showJoinNow');
    const showSignIn = document.getElementById('showSignIn');
    const showForgotPassword = document.getElementById('showForgotPassword');
    const backToSignIn = document.getElementById('backToSignIn');
    
    // ===== ITO ANG NAWAWALA KANINA AT INAYOS NA NGAYON =====
    const openCustomerServiceLinks = document.querySelectorAll('#openCustomerService'); 
    
    // --- NAVBAR UPDATE LOGIC ---
    // ✅ PASTE MO ITONG BUONG FUNCTION BILANG KAPALIT NG LUMA MONG updateNavbar
function updateNavbar() {
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    if (!navActions) return;

    // Step 1: Burahin muna ang lahat ng laman ng nav-actions
    navActions.innerHTML = '';

    // Step 2: Laging idagdag ang cart icon (na may tamang ID para clickable)
    navActions.innerHTML += `<div class="cart-icon-container" id="cartContainer"><img src="https://api.iconify.design/material-symbols/shopping-cart-outline.svg?color=%234a4a4a" alt="Cart" id="cartIcon"><span class="cart-count" id="cartCount">0</span></div>`;

    // Step 3: Mag-desisyon kung anong buttons ang idadagdag base sa kung may naka-log in
    if (loggedInUser) {
        // Kung NAKA-LOG IN, ipakita ang user info at Logout button
        const pointsKey = `ericsonPoints_${loggedInUser.username}`;
        const userPoints = parseInt(localStorage.getItem(pointsKey)) || 0;
        navActions.innerHTML += `<div class="account-display"><div class="user-info"><strong>${loggedInUser.email}</strong><span class="points-badge">⭐ ${userPoints} pts</span></div></div><button class="btn btn-redeem" id="redeemBtnNav">Redeem</button><button class="btn btn-dark" id="logoutBtnNav">Logout</button>`;
    } else {
        // Kung HINDI naka-log in, ipakita ang Sign In at Join Now buttons
        navActions.innerHTML += `<button class="btn btn-light" id="signInBtn">Sign In</button><button class="btn btn-dark" id="joinNowBtn">Join Now</button>`;
    }

    // Step 4: Ikabit ulit ang mga event listeners sa mga bagong gawang buttons
    attachNavButtonListeners();
}
    function attachNavButtonListeners() {
        const signInBtn = document.getElementById('signInBtn');
        const joinNowBtn = document.getElementById('joinNowBtn');
        const logoutBtnNav = document.getElementById('logoutBtnNav');
        const redeemBtnNav = document.getElementById('redeemBtnNav');
        if (signInBtn) signInBtn.addEventListener('click', () => signInModal.style.display = 'flex');
        if (joinNowBtn) joinNowBtn.addEventListener('click', () => joinNowModal.style.display = 'flex');
        if (logoutBtnNav) {
            logoutBtnNav.addEventListener('click', () => {
                localStorage.removeItem('loggedInUser');
                alert('You have been logged out.');
                location.reload();
            });
        }
        if (redeemBtnNav) {
            redeemBtnNav.addEventListener('click', () => {
                const user = JSON.parse(localStorage.getItem('loggedInUser'));
                if (!user) return alert('Please log in to redeem points.');
                const pointsKey = `ericsonPoints_${user.username}`;
                let points = parseInt(localStorage.getItem(pointsKey)) || 0;
                if (points < 10) { return alert(`You need at least 10 points to redeem. You have ${points} points.`); }
                points -= 10;
                localStorage.setItem(pointsKey, points);
                alert('🎉 Congratulations! You have redeemed 10 points for a free coffee voucher.');
                updateNavbar();
            });
        }
    }
    
    // --- MODAL BEHAVIORS ---
    if(closeSignInModal) closeSignInModal.addEventListener('click', () => signInModal.style.display = 'none');
    if(closeJoinNowModal) closeJoinNowModal.addEventListener('click', () => joinNowModal.style.display = 'none');
    if(closeForgotPasswordModal) closeForgotPasswordModal.addEventListener('click', () => forgotPasswordModal.style.display = 'none');
    if(closeCustomerServiceModal) closeCustomerServiceModal.addEventListener('click', () => customerServiceModal.style.display = 'none');
    if(showJoinNow) showJoinNow.addEventListener('click', (e) => { e.preventDefault(); if(signInModal) signInModal.style.display = 'none'; if(joinNowModal) joinNowModal.style.display = 'flex'; });
    if(showSignIn) showSignIn.addEventListener('click', (e) => { e.preventDefault(); if(joinNowModal) joinNowModal.style.display = 'none'; if(signInModal) signInModal.style.display = 'flex'; });
    if(showForgotPassword) showForgotPassword.addEventListener('click', (e) => { e.preventDefault(); if(signInModal) signInModal.style.display = 'none'; if(forgotPasswordModal) forgotPasswordModal.style.display = 'flex'; });
    if(backToSignIn) backToSignIn.addEventListener('click', (e) => { e.preventDefault(); if(forgotPasswordModal) forgotPasswordModal.style.display = 'none'; if(signInModal) signInModal.style.display = 'flex'; });

    // ===== AYOS NA CUSTOMER SERVICE MODAL LOGIC (TAMA NA) =====
    openCustomerServiceLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const user = JSON.parse(localStorage.getItem('loggedInUser'));
            if (user && customerServiceModal) {
                document.getElementById('feedbackName').value = user.username;
                document.getElementById('feedbackEmail').value = user.email;
                customerServiceModal.style.display = 'flex';
            } else {
                alert('Please sign in to send a message.');
                if (signInModal) signInModal.style.display = 'flex';
            }
        });
    });

    if(feedbackForm) {
        feedbackForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const name = document.getElementById('feedbackName').value;
            const email = document.getElementById('feedbackEmail').value;
            const message = document.getElementById('feedbackMessage').value.trim();
            if (!message) return alert('Message cannot be empty.');
            try {
                const { error } = await supabaseClient.from('feedback').insert([{ name, email, message }]);
                if (error) throw error;
                alert('Thank you! Your message has been sent.');
                feedbackForm.reset();
                customerServiceModal.style.display = 'none';
            } catch (error) {
                alert('Failed to send message: ' + error.message);
            }
        });
    }

    // --- REGISTER LOGIC (with Supabase) ---
    // --- SIGN UP LOGIC (BAGONG VERSION NA MAY VALIDATION) ---
if (joinNowForm) {
    joinNowForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const username = document.getElementById('joinUsername').value.trim();
        const email = document.getElementById('joinEmail').value.trim();
        const password = document.getElementById('joinPassword').value;
        const confirmPassword = document.getElementById('joinConfirmPassword').value;
        const secretQuestion = document.getElementById('joinSecretQuestion').value;
        const secretAnswer = document.getElementById('joinSecretAnswer').value.trim();

        // --- ITO ANG BAGONG DAGDAG ---
        if (password.length < 6) {
            return alert('Password must be at least 6 characters long.');
        }
        // --- END NG BAGONG DAGDAG ---

        if (password !== confirmPassword) return alert('Passwords do not match.');
        if (!secretQuestion || !secretAnswer) return alert('Please provide a secret question and answer.');
        try {
            const { data: existingUsers, error: checkError } = await supabaseClient.from('users').select('username, email').or(`username.eq.${username},email.eq.${email}`);
            if (checkError) throw checkError;
            if (existingUsers && existingUsers.length > 0) { return alert('An account with this username or email already exists.'); }
            const { error: insertError } = await supabaseClient.from('users').insert([{ username, email, password, secretQuestion, secretAnswer }]);
            if (insertError) throw insertError;
            alert('Account created successfully! Please sign in.');
            joinNowForm.reset();
            joinNowModal.style.display = 'none';
            signInModal.style.display = 'flex';
        } catch (error) {
            alert('Error: ' + error.message);
        }
    });
}

    // --- SIGN IN LOGIC (with Supabase) ---
    if (signInForm) {
        signInForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const identifier = document.getElementById('signInIdentifier').value.trim();
            const pass = document.getElementById('signInPassword').value;
            try {
                const { data, error } = await supabaseClient.from('users').select('*').or(`username.eq.${identifier},email.eq.${identifier}`).single();
                if (error || !data) throw new Error("Invalid credentials or user not found.");
                if (data.password === pass) {
                    const userSession = { id: data.id, username: data.username, email: data.email };
                    localStorage.setItem('loggedInUser', JSON.stringify(userSession));
                    const pointsKey = `ericsonPoints_${data.username}`;
                    if (!localStorage.getItem(pointsKey)) { localStorage.setItem(pointsKey, '0'); }
                    alert(`Welcome, ${data.username}!`);
                    signInModal.style.display = 'none';
                    location.reload();
                } else {
                    alert('Invalid credentials.');
                }
            } catch (error) {
                alert(error.message);
            }
        });
    }

    // --- FORGOT PASSWORD LOGIC ---
    const findAccountForm = document.getElementById('findAccountForm');
    const verifyAnswerForm = document.getElementById('verifyAnswerForm');
    const resetPasswordForm = document.getElementById('resetPasswordForm');
    let userToReset = null; 
    if(findAccountForm){ 
        findAccountForm.addEventListener('submit', async (e) => { 
            e.preventDefault(); 
            const identifier = document.getElementById('findUserIdentifier').value.trim();
            try {
                const { data, error } = await supabaseClient.from('users').select('*').or(`username.eq.${identifier},email.eq.${identifier}`).single();
                if (error || !data) throw new Error("Account not found.");
                userToReset = data;
                const questionMap = {"pet": "What is your first pet's name?","mother": "What is your mother's maiden name?","city": "In what city were you born?"};
                document.getElementById('displaySecretQuestion').textContent = questionMap[userToReset.secretQuestion];
                document.getElementById('forgot-step-1').style.display = 'none';
                document.getElementById('forgot-step-2').style.display = 'block';
            } catch (error) {
                alert(error.message);
            }
        }); 
    }
    if(verifyAnswerForm){ 
        verifyAnswerForm.addEventListener('submit', (e) => { 
            e.preventDefault();
            const answer = document.getElementById('verifySecretAnswer').value.trim();
            if (userToReset && answer.toLowerCase() === userToReset.secretAnswer.toLowerCase()) {
                document.getElementById('userToResetDisplay').textContent = userToReset.username;
                document.getElementById('forgot-step-2').style.display = 'none';
                document.getElementById('forgot-step-3').style.display = 'block';
            } else {
                alert('Secret answer is incorrect.');
            }
        }); 
    }
    if(resetPasswordForm){ 
        resetPasswordForm.addEventListener('submit', async (e) => { 
            e.preventDefault();
            const newPassword = document.getElementById('resetNewPassword').value;
            const confirmPassword = document.getElementById('resetConfirmPassword').value;
            if (newPassword !== confirmPassword) return alert('Passwords do not match.');
            if (!newPassword) return alert('Password cannot be empty.');
            try {
                const { error } = await supabaseClient.from('users').update({ password: newPassword }).eq('id', userToReset.id);
                if (error) throw error;
                alert('Password reset successfully! Please sign in with your new password.');
                forgotPasswordModal.style.display = 'none';
                signInModal.style.display = 'flex';
            } catch (error) {
                alert('Failed to reset password: ' + error.message);
            }
        }); 
    }

    // --- SHOW PASSWORD LOGIC ---
    // --- SHOW PASSWORD LOGIC ---

// Para sa Join Now form
const showJoinPasswordCheckbox = document.getElementById('showJoinPassword');
if (showJoinPasswordCheckbox) {
    showJoinPasswordCheckbox.addEventListener('change', function() {
        const passwordInput = document.getElementById('joinPassword');
        const confirmPasswordInput = document.getElementById('joinConfirmPassword');
        const type = this.checked ? 'text' : 'password';
        passwordInput.type = type;
        confirmPasswordInput.type = type;
    });
}

// Para sa Sign In form
const showSignInPasswordCheckbox = document.getElementById('showSignInPassword');
if (showSignInPasswordCheckbox) {
    showSignInPasswordCheckbox.addEventListener('change', function() {
        const passwordInput = document.getElementById('signInPassword');
        passwordInput.type = this.checked ? 'text' : 'password';
    });
}
    
    // --- NAVBAR SCROLL EFFECT ---
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) navbar.classList.add('scrolled');
            else navbar.classList.remove('scrolled');
        });
    }

    // INITIAL CALL
    updateNavbar();
    // --- HAMBURGER MENU LOGIC ---
if (hamburgerMenu) {
    hamburgerMenu.addEventListener('click', () => {
        hamburgerMenu.classList.toggle('is-active');
        navLinksContainer.classList.toggle('is-active');
    });
}
});