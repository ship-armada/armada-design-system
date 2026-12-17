# Principles

Ten rules for a screen, a dialog, or a card. Component details live in `AGENTS.md`.

## Scope

- **Brand.** How Armada looks and feels: tokens, colour, Sunrise, type, the radius scale and surface levels, nesting, focus style, motion, and these principles. Focused tasks keep one reading width across a product; in the Armada app that's 420.
- **Pattern.** How a component works: its props, its behaviour, and its accessibility.
- **Armada app.** The current app only.

A rule in `AGENTS.md` and `docs/RULES.md` carries one of these tags. A rule tagged [App] names the Armada app.

## 1. One thing to read first

Every screen, dialog, and card has one primary message. Primary text is that message and the values. Secondary supports something primary next to it: a description under a title, a hint under a field. Muted is metadata: a time, a count. Never stack paragraphs of the same tone. If everything is grey, nothing leads. A title says the outcome, not the mechanism.

Why: a person should know what this is for before reading the rest.

Example: the backup dialog. Before, it was tabs and three grey paragraphs, titled "Export recovery secret". After, the title is "Back up your wallet", one primary sentence, a field grouped with its hint, and the raw secret behind a link.

## 2. Space shows what belongs together

Related things sit tight. A field and its hint are 8 apart. Groups are separated by 24. Content and actions get the largest gap, 32. When something seems to need more space, it usually needs grouping. A line that explains the one above it sits 8 below it. 24 separates groups, not lines of the same message.

Why: even gaps make a form look like a list. The gap should say whether two things are one idea.

Example: the passphrase and "At least 8 characters. Longer is stronger." are one group. That group sits 24 below the intro and 32 above the footer.

## 3. Unequal choices don't look equal

The safe, normal path leads. An advanced or risky path sits behind a quieter control, a link rather than a tab. Tabs are for peers. The quieter way is a `link` variant Button, not a ghost button. Ghost stays for icon-only and toolbar actions. It is still never the pair of a primary.

There are two kinds of unequal choice. When the quieter option is another way to do the task, it is a link, and a link has no selected state. When the choice is a setting that stays chosen, every option has a name and a line saying its outcome, every option shows a selected state whichever one is picked, and choosing the risky one shows a warning Notice. Unequal is not hidden: the quieter setting is still clearly an option.

Why: a tab says both options are normal. A risky option then looks as safe as the default. A link does not stay chosen. A setting does, so the quieter one stays visible and the risky one is marked.

Example: downloading an encrypted backup is the footer action. "Show the raw secret instead" is a link variant Button under the footer, not a tab beside it.

Example: who can see a transfer is a setting that stays chosen. Each option has a name and a line saying its outcome. Whichever is picked shows a selected state. The risky one shows a warning Notice.

## 4. Don't disable, guide

If an action can't happen yet, the button stays full colour, says what's missing, and a click points to it. Disabled is only for something that can't happen here. It is grey, never faded.

Why: a grey faded button hides the way forward. A full-colour button that points at the missing field tells the person what to do.

Example: Download backup stays full colour until the passphrase has 8 characters. A click before that shakes the field and focuses it. A control that cannot run on this screen is grey, with no opacity fade.

## 5. Actions have one place and one leader

One signature action per product gets the hero (Sunrise) treatment. In the Armada app that is Shield. One primary per view. A footer pair is equal width, secondary on the left and primary on the right. Ghost is never the pair of a primary. Dialog actions live in the footer. A trailing arrow means this takes you somewhere else.

Why: two primaries, or a ghost beside a primary, make the next step a guess. An arrow on a button that stays here is decoration.

Example: Cancel and Download backup fill the dialog footer, equal width. The raw-secret link sits under that pair. It is not the secondary button.

## 6. Surfaces: level, then nesting

Pick a level, not a radius. Levels halve: hero 40, featured 20, subtle 10. Item is the floor, 4. Inside another surface, the radius is the parent's radius minus the padding between them, so the corners connect. When the padding is as large as the parent's radius, the corners can't connect, and the floor applies. Nesting decides the radius. The level decides the fill. A featured surface is one message with at most one action. A panel shares a radius with a level and never its fill.

Why: a one-off radius doesn't say what the surface is, and a nested corner that doesn't follow the outer one looks broken.

Example: a side panel uses the hero radius, 40, and the panel fill. A sheet uses the featured radius, 20, and the same panel fill. A banner uses the featured level, including its fill.

## 7. Fill follows the background

On the wash, controls are frost. On an opaque panel, they are grey. A secondary button and a field always share a fill. The container sets the surface, not each screen.

Why: a translucent control on an opaque panel, or a grey control on the wash, looks like it belongs somewhere else.

Example: inside a dialog, Cancel and the passphrase field are both surface-raised. The dialog sets that. The screen does not pass a surface on each control.

## 8. One gradient, few colours

Sunrise is the only gradient: 135° on a round control, 90° on a pill, to the bottom on a full-screen or page-size surface. Never use it on a disabled control. Tone shows in an icon, not in a tinted fill or a border. States never use opacity. Red shows only as the error tone and the danger action.

Why: a second gradient, or a faded state, makes the brand and the disabled look accidental.

Example: a Notice uses the featured fill in both themes. Info, warning, and error change the icon colour only. There is no tinted fill and no border.

## 9. Speak in outcomes, not mechanisms

A person should not need to know how the protocol works in order to act. Copy says what happens and what to do next. A label says what a field is. A placeholder shows the format.

When money is involved, say what happened to it and what happens next. Never "may" or "might".

Why: a mechanism in the title or the placeholder makes the screen a spec. A hedge on money leaves the person unsure whether the amount moved.

Example: the backup title is "Back up your wallet", not "Export recovery secret". The passphrase label is "Passphrase". A placeholder on an address field shows `0zk…` or `0x…`, and does not repeat the label.

Example: "Sending is paused right now. Your 25 USDC hasn't moved. Try again in a few minutes."

## 10. Keyboard and motion are first class

Focus rings are for the keyboard (`:focus-visible`). A container that takes focus only to move it inside never shows one. Tap targets are 44. Every duration is a token. Reduced motion is respected.

Why: a ring on click, a target under 44, or a duration written as a number, leaves keyboard and motion as an afterthought.

Example: a dialog takes focus when it opens and draws no ring. Its buttons and fields do. A small round button is 40 across and still has a 44 tap target. The press is `motion-duration-fast`, and reduced motion drops it.
