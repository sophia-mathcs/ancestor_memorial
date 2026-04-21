(function () {
  const REVEAL_MS = 1_000;

  document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("openDiary");
    const slot = document.getElementById("diaryBtnSlot");
    const panel = document.getElementById("diaryPanel");
    const diaryBlocks = Array.from(document.querySelectorAll(".diary-text"));
    if (!btn || !panel || !slot) return;

    const revealBlock = (index) => {
      const target = diaryBlocks[index];
      if (!target) return;
      target.classList.add("is-visible");
    };

    const setupNextButtons = () => {
      diaryBlocks.forEach((block, index) => {
        if (index >= diaryBlocks.length - 1) return;

        const nextBtn = document.createElement("button");
        nextBtn.type = "button";
        nextBtn.className = "next-page-btn";
        const pointsToLast = index === diaryBlocks.length - 2;
        nextBtn.textContent = pointsToLast ? "the end" : "next page";
        nextBtn.dataset.nextIndex = String(index + 1);

        nextBtn.addEventListener("click", () => {
          revealBlock(index + 1);
          nextBtn.disabled = true;
        });

        block.appendChild(nextBtn);
      });
    };

    setupNextButtons();

    window.setTimeout(() => {
      slot.classList.add("is-revealed");
      btn.classList.add("is-revealed");
      btn.removeAttribute("aria-hidden");
      btn.removeAttribute("tabindex");
    }, REVEAL_MS);

    btn.addEventListener("click", () => {
      if (btn.disabled) return;
      panel.classList.add("is-open");
      panel.setAttribute("aria-hidden", "false");
      btn.setAttribute("aria-expanded", "true");
      btn.disabled = true;
      revealBlock(0);
    });

    const bindDecisionGroup = (groupName, resultId, outcomes) => {
      const inputs = document.querySelectorAll(`input[name="${groupName}"]`);
      const result = document.getElementById(resultId);
      if (inputs.length === 0 || !result) return;

      const renderDecision = (value) => {
        const text = outcomes[value];
        if (!text) return;
        result.textContent = text;
        result.classList.add("is-visible");
      };

      inputs.forEach((input) => {
        input.addEventListener("change", () => {
          renderDecision(input.value);
        });
        input.addEventListener("click", () => {
          const selected = document.querySelector(`input[name="${groupName}"]:checked`);
          if (!selected) return;
          renderDecision(selected.value);
        });
      });
    };

    bindDecisionGroup("decision-1930-12-01", "decisionResult", {
      skating:
        "The teacher told my father, and he gave me a harsh scolding. I learned my lesson and didn't dare slack off in my studies again.",
      class:
        "My teacher praised my hard work, which made my father very happy. At the New Year, he bought some meat as a reward for me.",
    });

    bindDecisionGroup("decision-1938-04-25", "decisionResult19380425", {
      "go-myself":
        "Perhaps it was the boldness of youth, or some kind of confidence I couldn’t explain, but I told my father I would go and serve as their interpreter. On April 21, the Japanese massacred civilians in Linyi, sparing neither the old nor the young. The villagers are terrified; at the mere mention of them, doors are shut tight. No one would willingly take on the role of interpreter. He looked at me for a long time, sorrow in his eyes, and neither of us said a word.",
      "suggest-others":
        "My father went from house to house with gifts, asking several educated men, but each one turned him down without hesitation. On April 21, the Japanese massacred civilians in Linyi, sparing neither the old nor the young. The villagers are terrified; at the mere mention of them, doors are shut tight. No one would willingly take on the role of interpreter. He looked at me for a long time, sorrow in his eyes, and neither of us said a word. In the end, I am my father’s only choice.",
    });

    bindDecisionGroup("decision-1960-11-01", "decisionResult19601101", {
      "give-money":
        "I thought about it for a long time. This money might help them get through the winter. In the end, I gave it all to my neighbor and told him he didn’t need to pay me back. He was very grateful, but also a little surprised. Perhaps he thought we still had something left to give, even at a time like this.",
      "leave-money":
        "I told him we had nothing to spare. Later, I heard he went from house to house, trying to borrow from others, but no one could help him. Not long after, his child fell ill. That was when my wife urged me to give them the money. Looking at my own children, I couldn’t help thinking of his. Late that night, I took the money and brought it to him. He was very grateful, but also a little surprised. Perhaps he thought we still had something left to give, even at a time like this.",
    });
  });
})();
