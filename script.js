/* -------------------------------------------------------------
   InAmigos Foundation - Webpage Interactivity & Logic
   ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Main Navigation Header Scroll State ---
    const header = document.querySelector('.main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- 2. Mobile Menu Toggle ---
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            menuToggle.classList.toggle('active');
            
            // Toggle hamburger icon animation
            const bars = menuToggle.querySelectorAll('.bar');
            if (menuToggle.classList.contains('active')) {
                bars[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
                bars[1].style.opacity = '0';
                bars[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
            } else {
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            }
        });

        // Close mobile menu when a nav link is clicked
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                menuToggle.classList.remove('active');
                const bars = menuToggle.querySelectorAll('.bar');
                bars.forEach(bar => bar.style.transform = 'none');
                bars[1].style.opacity = '1';

                // Update active link class
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            });
        });
    }

    // --- 3. Interactive Stats Counter Animation ---
    const stats = document.querySelectorAll('.stat-number');
    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const limit = parseInt(target.getAttribute('data-target'), 10);
                let count = 0;
                const duration = 2000; // 2 seconds animation duration
                const increment = Math.ceil(limit / (duration / 30));
                
                const timer = setInterval(() => {
                    count += increment;
                    if (count >= limit) {
                        target.innerText = limit.toLocaleString();
                        clearInterval(timer);
                    } else {
                        target.innerText = count.toLocaleString();
                    }
                }, 30);
                
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(stat => counterObserver.observe(stat));

    // --- 4. Interactive Projects Filter ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button state
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                // Add fade effect out
                card.style.opacity = '0';
                card.style.transform = 'scale(0.9)';
                
                setTimeout(() => {
                    if (filterValue === 'all' || category === filterValue) {
                        card.classList.remove('hidden');
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        card.classList.add('hidden');
                    }
                }, 300);
            });
        });
    });

    // --- 5. Interactive Donation Impact Calculator ---
    const customAmountInput = document.getElementById('customAmount');
    const presetButtons = document.querySelectorAll('.amount-presets .amount-btn');
    const resultsContainer = document.getElementById('calculatorResults');

    const updateCalculatorResults = (val) => {
        const amount = parseFloat(val) || 0;
        
        // Impact factor equations
        const meals = Math.floor(amount / 50);
        const trees = Math.floor(amount / 100);
        const strayFeed = Math.floor(amount / 150);
        const educationHours = Math.floor(amount / 500);

        if (amount <= 0) {
            resultsContainer.innerHTML = `
                <div class="result-item" style="color: var(--text-muted); justify-content: center; width: 100%; text-align: center;">
                    <i class="fa-solid fa-heart" style="color: var(--secondary); margin-right: 8px;"></i> Enter any amount to see the impact of your support.
                </div>
            `;
            return;
        }

        if (meals === 0 && trees === 0 && strayFeed === 0 && educationHours === 0) {
            resultsContainer.innerHTML = `
                <div class="result-item" style="color: var(--primary); justify-content: center; width: 100%; text-align: center; display: flex; flex-direction: column; gap: 8px;">
                    <div><i class="fa-solid fa-hands-holding-heart" style="font-size: 1.5rem; color: var(--secondary);"></i></div>
                    <span><strong>Every rupee counts!</strong> Your contribution of <strong>₹${amount.toFixed(2)}</strong> will be pooled to support hunger relief, animal feeding, and children's education materials.</span>
                </div>
            `;
            return;
        }

        resultsContainer.innerHTML = `
            <div class="result-item" style="${meals > 0 ? '' : 'opacity: 0.5;'}">
                <i class="fa-solid fa-bowl-food" style="color: var(--secondary);"></i>
                <span>Provides <strong>${meals} nutritious meals</strong> to children (Project SEVA)</span>
            </div>
            <div class="result-item" style="${trees > 0 ? '' : 'opacity: 0.5;'}">
                <i class="fa-solid fa-tree" style="color: #2e7d32;"></i>
                <span>Nurtures <strong>${trees} native trees</strong> planted in parks (Project Prakriti)</span>
            </div>
            <div class="result-item" style="${strayFeed > 0 ? '' : 'opacity: 0.5;'}">
                <i class="fa-solid fa-dog" style="color: var(--primary-light);"></i>
                <span>Feeds stray dogs and cows for <strong>${strayFeed} days</strong> (Project JEEV)</span>
            </div>
            <div class="result-item" style="${educationHours > 0 ? '' : 'opacity: 0.5;'}">
                <i class="fa-solid fa-computer" style="color: var(--primary);"></i>
                <span>Provides <strong>${educationHours} hours</strong> of digital classes (Project Bachpanshala)</span>
            </div>
        `;
    };

    // Handle preset clicks
    presetButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            presetButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const value = btn.getAttribute('data-amount');
            customAmountInput.value = ''; // clear custom input
            updateCalculatorResults(value);
        });
    });

    // Handle custom input
    if (customAmountInput) {
        customAmountInput.addEventListener('input', (e) => {
            const value = e.target.value;
            
            // Remove active state from preset buttons
            presetButtons.forEach(b => b.classList.remove('active'));
            
            // If the value matches one of the presets, highlight it
            presetButtons.forEach(b => {
                if (b.getAttribute('data-amount') === value) {
                    b.classList.add('active');
                }
            });

            updateCalculatorResults(value);
        });
    }

    // Set initial calculator view (defaults to 0.00 / custom input)
    updateCalculatorResults(0);

    // Donate button click trigger
    const btnInitiateDonate = document.getElementById('btnInitiateDonate');
    if (btnInitiateDonate) {
        btnInitiateDonate.addEventListener('click', () => {
            let finalAmount = 0;
            const activeBtn = document.querySelector('.amount-presets .amount-btn.active');
            if (activeBtn) {
                finalAmount = activeBtn.getAttribute('data-amount');
            } else if (customAmountInput && customAmountInput.value) {
                finalAmount = customAmountInput.value;
            }

            if (finalAmount <= 0) {
                alert('Please enter a donation amount greater than ₹0.00.');
                return;
            }

            // Donor validation
            const donorEmail = document.getElementById('donorEmail');
            const donorPhone = document.getElementById('donorPhone');
            const emailErr = document.getElementById('donorEmailError');
            const phoneErr = document.getElementById('donorPhoneError');
            
            let isValid = true;
            
            // Email verification (regex check)
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!donorEmail.value.trim() || !emailRegex.test(donorEmail.value.trim())) {
                donorEmail.style.borderColor = 'var(--secondary)';
                emailErr.style.display = 'block';
                isValid = false;
            } else {
                donorEmail.style.borderColor = '';
                emailErr.style.display = 'none';
            }

            // Phone verification (10 digits check)
            const phoneRegex = /^\d{10}$/;
            if (!donorPhone.value.trim() || !phoneRegex.test(donorPhone.value.trim())) {
                donorPhone.style.borderColor = 'var(--secondary)';
                phoneErr.style.display = 'block';
                isValid = false;
            } else {
                donorPhone.style.borderColor = '';
                phoneErr.style.display = 'none';
            }

            if (!isValid) return;

            openPaymentModal(finalAmount);
        });
    }

    // --- 6. Form Tab Selection (Volunteer vs Intern) ---
    const formTabButtons = document.querySelectorAll('.form-tab-btn');
    const formRoleInput = document.getElementById('formRole');
    const resumeRow = document.getElementById('resumeUploadRow');
    const resumeInput = document.getElementById('resumeLink');

    formTabButtons.forEach(tab => {
        tab.addEventListener('click', () => {
            formTabButtons.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const role = tab.getAttribute('data-form-role');
            formRoleInput.value = role;

            if (role === 'intern') {
                resumeRow.style.display = 'block';
                resumeInput.setAttribute('required', 'true');
            } else {
                resumeRow.style.display = 'none';
                resumeInput.removeAttribute('required');
                resumeInput.value = '';
                document.getElementById('resumeError').parentNode.classList.remove('has-error');
            }
        });
    });

    // --- 7. Interactive Form Validation & Animation ---
    const joinForm = document.getElementById('joinForm');
    const successMsg = document.getElementById('formSuccessMessage');
    const formSpinner = document.getElementById('formSpinner');
    const btnSubmit = document.getElementById('btnSubmitForm');

    if (joinForm) {
        joinForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Reset error states
            const formGroups = joinForm.querySelectorAll('.form-group');
            formGroups.forEach(group => group.classList.remove('has-error'));

            let isValid = true;

            const name = document.getElementById('fullName');
            const email = document.getElementById('emailAddr');
            const phone = document.getElementById('phoneNum');
            const domain = document.getElementById('interestDomain');
            const role = formRoleInput.value;

            // Name verification
            if (!name.value.trim()) {
                name.parentNode.classList.add('has-error');
                isValid = false;
            }

            // Email verification (regex check)
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value.trim())) {
                email.parentNode.classList.add('has-error');
                isValid = false;
            }

            // Phone verification (10 digits check)
            const phoneRegex = /^\d{10}$/;
            if (!phoneRegex.test(phone.value.trim())) {
                phone.parentNode.classList.add('has-error');
                isValid = false;
            }

            // Domain check
            if (!domain.value) {
                domain.parentNode.classList.add('has-error');
                isValid = false;
            }

            // Resume/LinkedIn url check (if Intern role)
            if (role === 'intern') {
                const resumeLink = document.getElementById('resumeLink');
                const urlRegex = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;
                if (!urlRegex.test(resumeLink.value.trim())) {
                    resumeLink.parentNode.classList.add('has-error');
                    isValid = false;
                }
            }

            if (!isValid) return;

            // Trigger submit button loading state
            btnSubmit.disabled = true;
            btnSubmit.querySelector('.btn-text').style.opacity = '0.5';
            formSpinner.style.display = 'inline-block';

            // Simulate form submission delay
            setTimeout(() => {
                btnSubmit.disabled = false;
                btnSubmit.querySelector('.btn-text').style.opacity = '1';
                formSpinner.style.display = 'none';

                // Display success overlay
                joinForm.style.opacity = '0';
                setTimeout(() => {
                    joinForm.style.display = 'none';
                    successMsg.style.display = 'flex';
                }, 300);

            }, 1800);
        });
    }

    // Reset Form button action
    const btnReset = document.getElementById('btnResetForm');
    if (btnReset) {
        btnReset.addEventListener('click', () => {
            joinForm.reset();
            successMsg.style.display = 'none';
            joinForm.style.display = 'block';
            setTimeout(() => {
                joinForm.style.opacity = '1';
            }, 50);
        });
    }

    // --- 8. Interactive Project Details Modal System ---
    const modal = document.getElementById('projectModal');
    const modalClose = document.getElementById('modalClose');
    const detailButtons = document.querySelectorAll('.btn-project-detail');

    // Projects Content Database
    const projectsData = {
        seva: {
            title: 'Project SEVA - Hunger & Dignity Campaigns',
            badge: 'Human Welfare',
            lead: 'To eliminate hunger and promote dignity for daily earners, children, and homeless individuals by providing them with nutritious food and clean clothes.',
            image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80',
            bullets: [
                'Over 50,000+ meals cooked under strict hygiene and distributed to roadside communities.',
                'Specialized winter drives distributing blankets and socks to protect homeless families from freezing conditions.',
                'Disaster relief packages containing dry rations (rice, lentils, oil) for low-income families.',
                'Active social media campaign using hashtags like <strong>#ProjectSeva</strong> and <strong>#InAmigos</strong> to coordinate community food drops.',
                'Volunteering roles include meal preparation, field packaging, mapping distribution locations, and writing local awareness stories.'
            ]
        },
        bachpanshala: {
            title: 'Project BACHPANSHALA - Bridging Digital Gaps',
            badge: 'Education',
            lead: 'A specialized digital learning program that sets up study centers in underprivileged areas to teach children digital tools, core academics, and basic life skills.',
            image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80',
            bullets: [
                '12 active learning centers established in slum and rural districts of Chhattisgarh.',
                'Curriculums including fundamental coding blocks, Microsoft Office operations, general science, and communication english.',
                'Mentorship programs where college student volunteers act as weekly academic guides.',
                'Special computer donations campaign to procure tablets and laptops for children.',
                'Promoted under <strong>#DigitalBachpanshala</strong> and <strong>#EducateIndia</strong> to gather tech accessories and volunteer teachers.'
            ]
        },
        jeev: {
            title: 'Project JEEV - Compassionate Stray Welfare',
            badge: 'Nature & Animals',
            lead: 'To build a safe, peaceful ecosystem for stray dogs and cows by supplying nutrition, rescuing wounded animals, and running community vaccination drives.',
            image: 'jeev.png',
            bullets: [
                'Daily animal feeding routes feeding over 10,000+ stray dogs and cows.',
                'First-aid medical kits provided to volunteers to treat minor canine injuries on the spot.',
                'Reflective collars distributed to strays to dramatically reduce vehicle collisions at night.',
                'Public awareness campaigns teaching citizens how to co-exist peacefully with community animals.',
                'Driven online through the hashtag <strong>#ProjectJeev</strong> to recruit field feeders and coordinate animal rescue operations.'
            ]
        },
        udaan: {
            title: 'Project UDAAN - Women Empowerment & Hygiene',
            badge: 'Human Welfare',
            lead: 'A developmental initiative to uplift women from rural self-help groups by building sanitary hygiene awareness and providing skill training.',
            image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=80',
            bullets: [
                'Over 5,000+ biodegradable sanitary pads distributed to schoolgirls and mothers.',
                'Hygiene awareness workshops to break old biological myths around menstruation.',
                'Stitching, tailoring, and handicraft training programs to generate sustainable home income.',
                'Collaboration with local women self-help cooperatives to sell handcrafted items online.',
                'Amplified online through campaigns like <strong>#EmpowerWomen</strong> and <strong>#ProjectUdaan</strong>.'
            ]
        },
        prakriti: {
            title: 'Project PRAKRITI - Environmental Revitalization',
            badge: 'Nature & Animals',
            lead: 'To restore local ecosystems by organizing tree plantation drives, urban garden setups, and promoting sustainable solid waste management.',
            image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80',
            bullets: [
                '15,000+ native saplings planted in schools, public parks, and highways.',
                'Regular watering and nurturing schedules to maintain a high sapling survival rate.',
                'Zero-plastic awareness drives in local municipal markets.',
                'Assisting small farmers in applying biological fertilizers (compost, green manure) instead of synthetic pesticides.',
                'Online tag coordination via <strong>#ProjectPrakriti</strong> and <strong>#PlantForFuture</strong>.'
            ]
        },
        vikas: {
            title: 'Project VIKAS - Structured Youth Internships',
            badge: 'Education',
            lead: 'To equip college students and young professionals with corporate readiness, digital proficiency, and civic empathy through real-world social internships.',
            image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
            bullets: [
                'Over 30,000+ students trained nationwide across various technical and business roles.',
                'Internship domains: content writing, graphic design, social media marketing, web development, HR operations, and database management.',
                'Top-performing students receive certified credentials, letters of recommendation (LOR), and LinkedIn endorsements.',
                'A core portion of the internship includes running digital social campaigns to expand the reach of other grassroot projects.',
                'Fostered under <strong>#ProjectVikas</strong> and <strong>#InternshipWithImpact</strong>.'
            ]
        }
    };

    // Open Modal function
    const openModal = (projectId) => {
        const data = projectsData[projectId];
        if (!data) return;

        // Set visual elements in modal card
        const modalHeader = document.getElementById('modalHeaderVisual');
        modalHeader.innerHTML = `<img src="${data.image}" alt="${data.title}">`;
        
        document.getElementById('modalBadge').innerText = data.badge;
        document.getElementById('modalTitle').innerText = data.title;
        document.getElementById('modalLead').innerText = data.lead;

        // Reset badge colors based on category
        const mBadge = document.getElementById('modalBadge');
        mBadge.className = 'badge';
        if (data.badge === 'Human Welfare') mBadge.classList.add('welfare-tag');
        else if (data.badge === 'Education') mBadge.classList.add('education-tag');
        else if (data.badge === 'Nature & Animals') mBadge.classList.add('environment-tag');

        // Populate bullets list
        const bulletsList = document.getElementById('modalBullets');
        bulletsList.innerHTML = '';
        data.bullets.forEach(bullet => {
            const li = document.createElement('li');
            li.innerHTML = bullet;
            bulletsList.appendChild(li);
        });

        // Show modal backdrop
        modal.classList.add('open');
        document.body.style.overflow = 'hidden'; // prevent background body scroll
    };

    // Close Modal function
    const closeModal = () => {
        modal.classList.remove('open');
        document.body.style.overflow = ''; // restore background body scroll
    };

    // Add event listeners to cards' details buttons
    detailButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const projectId = btn.getAttribute('data-project');
            openModal(projectId);
        });
    });

    // Close modal when close button is clicked
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    // Close modal when clicking outside the card
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
        const paymentModal = document.getElementById('paymentModal');
        if (e.target === paymentModal) {
            closePaymentModal();
        }
    });

    // Close modal when Escape key is pressed
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (modal.classList.contains('open')) {
                closeModal();
            }
            const paymentModal = document.getElementById('paymentModal');
            if (paymentModal && paymentModal.classList.contains('open')) {
                closePaymentModal();
            }
        }
    });

    // --- 9. Payment Transaction System (UPI & Razorpay) ---
    let currentPaymentAmount = 0;

    const openPaymentModal = (amount) => {
        currentPaymentAmount = parseFloat(amount) || 0;

        // Update checkout amount display text
        const checkoutAmountText = document.getElementById('checkoutAmountText');
        if (checkoutAmountText) {
            checkoutAmountText.innerText = '₹' + currentPaymentAmount.toLocaleString('en-IN', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            });
        }

        // Generate UPI Deep Link (Simplified format for maximum compatibility across GPay, PhonePe, Paytm)
        const upiLinkStr = `upi://pay?pa=inamigosfoundation@sbi&pn=InAmigos%20Foundation&tn=Donation&am=${currentPaymentAmount.toFixed(2)}&cu=INR`;
        const upiDeepLink = document.getElementById('upiDeepLink');
        if (upiDeepLink) {
            upiDeepLink.href = upiLinkStr;
        }

        // Generate Dynamic QR Code via client-side QRious library (offline-capable)
        const upiQrCanvas = document.getElementById('upiQrCanvas');
        if (upiQrCanvas) {
            try {
                new QRious({
                    element: upiQrCanvas,
                    value: upiLinkStr,
                    size: 200,
                    level: 'M'
                });
            } catch (err) {
                console.error("QRious generation failed: ", err);
            }
        }

        // Reset to first tab (UPI)
        const upiTabBtn = document.getElementById('upiTabBtn');
        const razorpayTabBtn = document.getElementById('razorpayTabBtn');
        const upiPaymentContent = document.getElementById('upiPaymentContent');
        const razorpayPaymentContent = document.getElementById('razorpayPaymentContent');

        if (upiTabBtn && razorpayTabBtn && upiPaymentContent && razorpayPaymentContent) {
            upiTabBtn.classList.add('active');
            razorpayTabBtn.classList.remove('active');
            upiPaymentContent.style.display = 'block';
            upiPaymentContent.classList.add('active');
            razorpayPaymentContent.style.display = 'none';
            razorpayPaymentContent.classList.remove('active');
        }

        // Open payment modal
        const paymentModal = document.getElementById('paymentModal');
        if (paymentModal) {
            paymentModal.classList.add('open');
            document.body.style.overflow = 'hidden';
        }
    };

    const closePaymentModal = () => {
        const paymentModal = document.getElementById('paymentModal');
        if (paymentModal) {
            paymentModal.classList.remove('open');
            document.body.style.overflow = '';
        }
    };

    const paymentModalClose = document.getElementById('paymentModalClose');
    if (paymentModalClose) {
        paymentModalClose.addEventListener('click', closePaymentModal);
    }

    // Tab switcher listeners
    const upiTabBtn = document.getElementById('upiTabBtn');
    const razorpayTabBtn = document.getElementById('razorpayTabBtn');
    const upiPaymentContent = document.getElementById('upiPaymentContent');
    const razorpayPaymentContent = document.getElementById('razorpayPaymentContent');

    if (upiTabBtn && razorpayTabBtn) {
        upiTabBtn.addEventListener('click', () => {
            upiTabBtn.classList.add('active');
            razorpayTabBtn.classList.remove('active');
            upiPaymentContent.style.display = 'block';
            upiPaymentContent.classList.add('active');
            razorpayPaymentContent.style.display = 'none';
            razorpayPaymentContent.classList.remove('active');
        });

        razorpayTabBtn.addEventListener('click', () => {
            razorpayTabBtn.classList.add('active');
            upiTabBtn.classList.remove('active');
            razorpayPaymentContent.style.display = 'block';
            razorpayPaymentContent.classList.add('active');
            upiPaymentContent.style.display = 'none';
            upiPaymentContent.classList.remove('active');
        });
    }

    // Copy UPI ID button listener
    const btnCopyUpi = document.getElementById('btnCopyUpi');
    if (btnCopyUpi) {
        btnCopyUpi.addEventListener('click', () => {
            navigator.clipboard.writeText('inamigosfoundation@sbi').then(() => {
                const icon = btnCopyUpi.querySelector('i');
                if (icon) {
                    icon.className = 'fa-solid fa-check';
                    icon.style.color = '#2e7d32';
                    setTimeout(() => {
                        icon.className = 'fa-regular fa-copy';
                        icon.style.color = '';
                    }, 2000);
                }
            }).catch(err => {
                console.error('Failed to copy: ', err);
            });
        });
    }

    // Razorpay checkout modal listener
    const btnRazorpaySubmit = document.getElementById('btnRazorpaySubmit');
    if (btnRazorpaySubmit) {
        btnRazorpaySubmit.addEventListener('click', () => {
            if (currentPaymentAmount <= 0) return;

            const key = document.getElementById('razorpayKey').value.trim() || 'rzp_test_demoKey123';

            const prefillName = "";
            const prefillEmail = document.getElementById('donorEmail') ? document.getElementById('donorEmail').value : '';
            const prefillPhone = document.getElementById('donorPhone') ? document.getElementById('donorPhone').value : '';

            const options = {
                "key": key,
                "amount": Math.round(currentPaymentAmount * 100), // paise
                "currency": "INR",
                "name": "InAmigos Foundation",
                "description": "Social Welfare Projects Contribution",
                "handler": function (response){
                    closePaymentModal();
                    alert(`Payment Successful!\n\nTransaction ID: ${response.razorpay_payment_id}\n\nThank you for your generous contribution of ₹${currentPaymentAmount.toLocaleString('en-IN')} to InAmigos Foundation. Your receipt has been generated.`);
                },
                "prefill": {
                    "name": prefillName,
                    "email": prefillEmail,
                    "contact": prefillPhone
                },
                "theme": {
                    "color": "#0d5c53"
                }
            };

            try {
                const rzp = new Razorpay(options);
                rzp.open();
            } catch (err) {
                console.error(err);
                alert("Could not load Razorpay SDK checkout interface. Please check your network connection or use the direct UPI option.");
            }
        });
    }
});
