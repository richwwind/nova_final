// ===== TOUR MANAGEMENT =====
const tourBtn = ["tour1", "tour2", "tour3"];
const tourLink = [
    "https://www.vietnambooking.com/du-lich/tour-ngu-hanh-son-hoi-an-1-ngay.html",
    "https://danangopentour.vn/tour-ngu-hanh-son-hoi-an-1-ngay.html",
    "https://saodieu.vn/travel/du-lich/tour-du-lich-lang-da-non-nuoc-pho-co-hoi-an-nua-ngay.html"
];

let currentLink = null;
tourBtn.forEach((btn, index) => {
    const element = document.getElementById(btn);
    if (element) {
        element.addEventListener('click', () => {
            currentLink = tourLink[index];
            openTourModal(`Tour ${index + 1}`);
        });
    }
});

// ===== MODAL IFRAME =====
const modalIframe = document.getElementById('iframeModal');
const tourFormSend = document.getElementById('tour-form');
const iframePreview = document.getElementById('iframePreview');
const detailLink = document.getElementById('detailLink');

if (tourFormSend) {
    tourFormSend.addEventListener('submit', (e) => {
        e.preventDefault();
        if (currentLink && modalIframe && iframePreview && detailLink) {
            iframePreview.src = currentLink;
            modalIframe.classList.remove('hidden');
            detailLink.href = currentLink;
        } else {
            showAlert('Đã gửi đăng ký. Chúng tôi sẽ liên hệ lại.');
        }
        closeTourModal();
    });
}

function closeIframeModal() {
    if (modalIframe && iframePreview && detailLink) {
        modalIframe.classList.add('hidden');
        iframePreview.src = '';
        detailLink.href = '';
    }
}

// ===== MOBILE TOGGLE =====
const mobileToggle = document.getElementById('mobile-toggle');
if (mobileToggle) {
    mobileToggle.addEventListener('click', function() {
        const m = document.getElementById('mobile-menu');
        if (m) {
            m.classList.toggle('hidden');
        }
    });
}

// ===== SMOOTH REVEAL ON SCROLL =====
const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            observer.unobserve(e.target);
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal-on-scroll').forEach(el => observer.observe(el));

// ===== MODAL TOUR =====
const tourModal = document.getElementById('tour-modal');

function openTourModal(title) {
    const modalTitle = document.getElementById('modal-title');
    if (modalTitle) {
        modalTitle.innerText = title || 'Đặt tour';
    }
    if (tourModal) {
        tourModal.classList.remove('hidden');
        tourModal.classList.add('flex');
    }
}

function closeTourModal() {
    if (tourModal) {
        tourModal.classList.add('hidden');
        tourModal.classList.remove('flex');
    }
}

// Click outside to close modal
if (tourModal) {
    tourModal.addEventListener('click', (e) => {
        if (e.target === tourModal) {
            closeTourModal();
        }
    });
}

// ===== ALERT HELPER =====
const alertModal = document.getElementById('alert-modal');

function showAlert(msg) {
    if (!alertModal) return;
    const alertMessage = document.getElementById('alert-message');
    if (alertMessage) {
        alertMessage.innerText = msg;
    }
    alertModal.classList.remove('hidden');
    alertModal.style.transform = 'translateY(0)';
    alertModal.style.opacity = '1';
    setTimeout(() => {
        alertModal.classList.add('hidden');
        alertModal.style.transform = 'translateY(20px)';
        alertModal.style.opacity = '0';
    }, 3000);
}

// ===== QUIZ DATA =====
const quizData = [
    {
        question: "Khi đi du lịch, bạn ưu tiên điều gì nhất?",
        options: [
            { text: "Chụp thật nhiều ảnh đẹp, 'sống ảo'", scores: { fire: 2, metal: 1 } },
            { text: "Tìm hiểu văn hóa, lịch sử, truyền thuyết", scores: { water: 2, wood: 1 } },
            { text: "Tìm một góc yên tĩnh để thư giãn, thiền định", scores: { metal: 2, water: 1 } },
            { text: "Thử các hoạt động mạo hiểm, khám phá", scores: { earth: 2, fire: 1 } },
            { text: "Mua sắm đồ thủ công, quà lưu niệm", scores: { wood: 2, earth: 1 } }
        ]
    },
    {
        question: "Bạn bị thu hút bởi kiểu không gian nào?",
        options: [
            { text: "Hang động kỳ bí, huyền ảo", scores: { water: 2, earth: 1 } },
            { text: "Chùa chiền cổ kính, linh thiêng", scores: { water: 2, metal: 1 } },
            { text: "Vách đá hùng vĩ, nơi ngắm hoàng hôn", scores: { fire: 2, earth: 1 } },
            { text: "Làng nghề thủ công nhộn nhịp, sáng tạo", scores: { wood: 2, metal: 1 } }
        ]
    },
    {
        question: "Màu sắc yêu thích của bạn trong nhóm này là?",
        options: [
            { text: "Hồng, Đỏ, Cam (Gam nóng)", scores: { fire: 2 } },
            { text: "Trắng, Vàng nhạt, Bạc (Gam sáng)", scores: { metal: 2 } },
            { text: "Xanh lá, Nâu (Gam tự nhiên)", scores: { wood: 2, earth: 1 } },
            { text: "Xanh dương, Đen (Gam sâu lắng)", scores: { water: 2 } }
        ]
    },
    {
        question: "Buổi tối lý tưởng của bạn là...",
        options: [
            { text: "Một buổi tiệc sôi động cùng bạn bè", scores: { fire: 2, wood: 1 } },
            { text: "Ngồi thiền, viết nhật ký hoặc đọc sách", scores: { metal: 2, water: 1 } },
            { text: "Trò chuyện sâu sắc, ý nghĩa bên gia đình", scores: { water: 2, earth: 1 } },
            { text: "Thử một công thức nấu ăn mới (ấm áp)", scores: { earth: 2 } }
        ]
    },
    {
        question: "Bạn thấy mình giống...?",
        options: [
            { text: "Ngọn lửa nhiệt huyết", scores: { fire: 2 } },
            { text: "Dòng nước mềm mại", scores: { water: 2 } },
            { text: "Cái cây vững chãi", scores: { wood: 2 } },
            { text: "Viên kim loại sáng tạo", scores: { metal: 2 } },
            { text: "Mặt đất ấm áp", scores: { earth: 2 } }
        ]
    }
];

const quizResults = {
    wood: {
        title: "Bạn là HÀNH MỘC 🌿",
        icon: "🌿",
        color: "text-theme-primary",
        description: "Bạn yêu thiên nhiên, sáng tạo và luôn phát triển. Giống như Mộc Sơn, bạn là người gắn kết, mang lại sức sống và là cái nôi của những ý tưởng mới.",
        suggestion: "Trải nghiệm 'Tour Làng nghề Non Nước' và tự tay làm vòng đá chắc chắn sẽ hợp với bạn!"
    },
    fire: {
        title: "Bạn là HÀNH HỎA 🔥",
        icon: "🔥",
        color: "text-theme-fire",
        description: "Bạn năng động, nhiệt huyết và luôn là trung tâm của mọi cuộc vui. Bạn tỏa sáng rực rỡ và truyền cảm hứng cho người khác, như vẻ đẹp của Hỏa Sơn lúc hoàng hôn.",
        suggestion: "Bạn sinh ra để 'sống ảo'! 'Tour Chụp ảnh' tại Hỏa Sơn là dành cho bạn!"
    },
    earth: {
        title: "Bạn là HÀNH THỔ 🌾",
        icon: "🌾",
        color: "text-theme-earth",
        description: "Bạn ấm áp, đáng tin cậy và là chỗ dựa vững chắc cho mọi người. Bạn kiên nhẫn, nuôi dưỡng và bao dung như ngọn Thổ Sơn hiền hòa.",
        suggestion: "Bạn hợp với 'Tour Khám phá Mạo hiểm' để khám phá những hang động ẩn sâu trong lòng đất mẹ."
    },
    metal: {
        title: "Bạn là HÀNH KIM ✨",
        icon: "✨",
        color: "text-theme-accent",
        description: "Bạn sắc sảo, tinh tế, sáng tạo và có tổ chức. Bạn tìm kiếm sự tĩnh tại và vẻ đẹp thuần khiết, giống như không gian thanh tịnh của Kim Sơn.",
        suggestion: "Một 'Tour Thiền & Yoga' tại Kim Sơn sẽ giúp bạn nạp lại năng lượng sáng tạo."
    },
    water: {
        title: "Bạn là HÀNH THỦY 🌊",
        icon: "🌊",
        color: "text-theme-secondary",
        description: "Bạn mềm mại, sâu sắc, linh hoạt và giàu lòng trắc ẩn. Bạn có khả năng thích nghi cao và mang một chiều sâu tâm hồn, giống như Thủy Sơn linh thiêng.",
        suggestion: "'Tour Tâm linh' ghé thăm chùa Linh Ứng và động Huyền Không sẽ chạm đến tâm hồn bạn."
    }
};

// Quiz state
let currentQuestionIndex = 0;
let userScores = { wood: 0, fire: 0, earth: 0, metal: 0, water: 0 };
let finalResult = '';

const quizStartEl = document.getElementById('quiz-start');
const quizQuestionEl = document.getElementById('quiz-question-area');
const quizResultEl = document.getElementById('quiz-result-area');
const questionTextEl = document.getElementById('question-text');
const optionsContainerEl = document.getElementById('options-container');
const progressTextEl = document.getElementById('question-progress');
const resultTitleEl = document.getElementById('result-title');
const resultIconEl = document.getElementById('result-icon');
const resultDescriptionEl = document.getElementById('result-description');
const resultSuggestionEl = document.getElementById('result-suggestion');

function startQuiz() {
    currentQuestionIndex = 0;
    userScores = { wood: 0, fire: 0, earth: 0, metal: 0, water: 0 };
    if (quizStartEl) quizStartEl.classList.add('hidden');
    if (quizResultEl) quizResultEl.classList.add('hidden');
    if (quizQuestionEl) quizQuestionEl.classList.remove('hidden');
    displayQuestion();
}

function displayQuestion() {
    if (!questionTextEl || !optionsContainerEl || !progressTextEl) return;
    
    const question = quizData[currentQuestionIndex];
    progressTextEl.innerText = `Câu ${currentQuestionIndex + 1}/${quizData.length}`;
    questionTextEl.innerText = question.question;
    optionsContainerEl.innerHTML = '';

    question.options.forEach(option => {
        const button = document.createElement('button');
        button.innerText = option.text;
        button.className = "w-full text-left bg-white p-5 rounded-lg border-2 border-gray-200 text-gray-700 font-medium quiz-option transition-all duration-300";
        button.onclick = () => selectAnswer(option.scores);
        optionsContainerEl.appendChild(button);
    });
}

function selectAnswer(scores) {
    for (const key in scores) {
        if (userScores.hasOwnProperty(key)) {
            userScores[key] += scores[key];
        }
    }
    
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        displayQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    if (!quizQuestionEl || !quizResultEl || !resultTitleEl || !resultIconEl || 
        !resultDescriptionEl || !resultSuggestionEl) return;
    
    quizQuestionEl.classList.add('hidden');
    quizResultEl.classList.remove('hidden');

    finalResult = Object.keys(userScores).reduce((a, b) => userScores[a] > userScores[b] ? a : b);
    const result = quizResults[finalResult];

    resultTitleEl.innerText = result.title;
    resultTitleEl.className = `font-display text-4xl font-bold mb-4 ${result.color}`;
    resultIconEl.innerText = result.icon;
    resultDescriptionEl.innerText = result.description;
    resultSuggestionEl.innerText = result.suggestion;
}

function shareResult() {
    if (finalResult && quizResults[finalResult]) {
        showAlert(`Chia sẻ kết quả: "Tôi là ${quizResults[finalResult].title}" (Đang phát triển)`);
    }
}

// ===== WISH WALL =====
const wishInput = document.getElementById('wish-input');
const wishContainer = document.getElementById('wish-wall-container');

async function sendWish() {
    if (!wishInput || !wishContainer) return;
    
    const wishText = wishInput.value.trim();
    if (wishText === "") {
        showAlert("Bạn chưa viết điều ước!");
        return;
    }

    const lantern = document.createElement('div');
    lantern.className = 'wish-lantern';
    lantern.innerText = wishText;

    const randomLeft = Math.random() * (wishContainer.offsetWidth - 150);
    lantern.style.left = `${Math.max(20, randomLeft)}px`;
    lantern.style.bottom = '10px';

    wishContainer.appendChild(lantern);

    setTimeout(() => {
        lantern.remove();
    }, 6000);
}

// ===== CONTACT FORM =====
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showAlert('Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi sớm.');
        // contactForm.reset();
    });
}