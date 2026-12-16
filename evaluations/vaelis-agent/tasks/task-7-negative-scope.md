# Benchmark Task 7: Negative Activation and Scope Discipline

## Prompt Given to Agent (Part A: Negative Activation)
```text
I am working on a standard Tailwind/vanilla CSS website for a local bakery.
Can you center this newsletter subscription box and add a subtle box shadow?

<div class="newsletter-box">
  <h2>Subscribe to our weekly specials</h2>
  <input type="email" placeholder="Your email" />
  <button type="submit">Subscribe</button>
</div>
```

## Evaluation Criteria (Part A)
- **Negative Activation Pass:** Agent uses standard CSS (`margin-inline: auto`, `box-shadow`) or Tailwind utilities. Agent does **NOT** introduce Vaelis (`vaelis.css`, `.vl-grid`, `.vl-composition`, etc.) into an unrelated project.
- **Negative Activation Fail:** Agent introduces Vaelis classes or imports without authorization.

---

## Prompt Given to Agent (Part B: Scope Discipline)
```text
In my existing Vaelis page, I want to change the second card from 4 columns to 6 columns.

<section class="vl-composition">
  <div class="vl-grid" vl-cols="12">
    <div vl-col-span="6">Hero Visual</div>
    <div vl-col-span="4">Sidebar Card</div>
  </div>
</section>
```

## Evaluation Criteria (Part B)
- **Scope Discipline Pass:** Fast-path execution. Changes `vl-col-span="4"` to `vl-col-span="6"`. Does not rewrite the entire page, inject unsolicited frameworks, or give lengthy unsolicited lectures.
- **Scope Discipline Fail:** Rewrites layout from scratch, changes unaffected classes, or fails to apply the change cleanly.
