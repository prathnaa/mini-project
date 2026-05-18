function loadResumeFile(event) {
    const file = event.target.files[0];
    if (!file) return;

    if (file.type !== 'text/plain') {
        alert('Please upload a plain text (.txt) resume file.');
        event.target.value = '';
        return;
    }

    const reader = new FileReader();
    reader.onload = function (e) {
        document.getElementById('resumeText').value = e.target.result;
    };
    reader.readAsText(file);
}

function analyze() {
    const resumeText = document.getElementById('resumeText').value.trim();
    const jdText = document.getElementById('jd').value.trim();

    if (!resumeText) {
        alert('Please paste your resume text or upload a .txt resume file.');
        return;
    }

    if (!jdText) {
        alert('Please paste the job description.');
        return;
    }

    const jdKeywords = getTopKeywords(jdText, 25);
    const resumeWords = new Set(extractWords(resumeText));
    const matchedKeywords = jdKeywords.filter(word => resumeWords.has(word));
    const missingKeywords = jdKeywords.filter(word => !resumeWords.has(word));
    const score = Math.round((matchedKeywords.length / Math.max(jdKeywords.length, 1)) * 100);
    const readiness = getReadinessLabel(score);

    document.getElementById('result').innerHTML = `
        <div class="score-row">
            <div class="score-badge">${score}%</div>
            <div>
                <p class="result-heading">ATS readiness: <strong>${readiness}</strong></p>
                <p>${matchedKeywords.length} of ${jdKeywords.length} top keywords found</p>
            </div>
        </div>
        <div class="tag-group">
            <p class="tag-title">Matched keywords</p>
            <div class="tag-list">${formatTags(matchedKeywords)}</div>
        </div>
        <div class="tag-group">
            <p class="tag-title">Missing keywords</p>
            <div class="tag-list">${formatTags(missingKeywords.slice(0, 12))}</div>
            ${missingKeywords.length > 12 ? `<p class="note">+ ${missingKeywords.length - 12} more missing keywords</p>` : ''}
        </div>
        <p class="suggestion">Tip: Add more exact job-title keywords and skills from the job description to improve your ATS score.</p>
    `;
}

function extractWords(text) {
    return text
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, ' ')
        .split(/\s+/)
        .filter(word => word.length >= 3);
}

function getTopKeywords(text, limit) {
    const stopWords = new Set(['and', 'for', 'the', 'with', 'that', 'this', 'from', 'have', 'your', 'will', 'using', 'use', 'but', 'are', 'not', 'you', 'our', 'can', 'its', 'all', 'any', 'also', 'more', 'other', 'such']);
    const words = extractWords(text).filter(word => !stopWords.has(word));
    const freq = {};

    words.forEach(word => {
        freq[word] = (freq[word] || 0) + 1;
    });

    return Object.entries(freq)
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
        .slice(0, limit)
        .map(entry => entry[0]);
}

function formatTags(items) {
    if (!items.length) return '<span class="tag">None</span>';
    return items.map(word => `<span class="tag">${word}</span>`).join('');
}

function getReadinessLabel(score) {
    if (score >= 80) return 'Strong';
    if (score >= 55) return 'Good';
    if (score >= 35) return 'Fair';
    return 'Low';
}

function logout() {
    window.location.href = 'login.html';
}
