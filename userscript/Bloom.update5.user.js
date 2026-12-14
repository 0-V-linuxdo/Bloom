// ==UserScript==
// @name         Bloom++
// @namespace    https://github.com/0-V-linuxdo/Bloom
// @version      2.1.10
// @description  Void++-style plugin host for chatgpt.com. Tab favicon, input history, recent chats, reply notify, next-prompt queue, Recents status, wider thread, thread outline, message times, streamer blur, custom home greeting, custom sidebar identity, hide Share, Dictation, sidebar name, Download apps, upgrade CTAs, and ads.
// @author       0-V-linuxdo & Bloom contributors
// @homepageURL  https://github.com/0-V-linuxdo/Bloom
// @supportURL   https://github.com/0-V-linuxdo/Bloom/issues
// @icon         https://raw.githubusercontent.com/0-V-linuxdo/Bloom/refs/heads/v2/assets/logos/app-icon/bloom-icon.svg
// @icon64       https://raw.githubusercontent.com/0-V-linuxdo/Bloom/refs/heads/v2/assets/logos/app-icon/bloom-icon-64.png
// @match        https://chatgpt.com/*
// @match        https://*.chatgpt.com/*
// @match        https://chat.openai.com/*
// @run-at       document-start
// @grant        GM_setClipboard
// @grant        GM_registerMenuCommand
// @grant        GM_notification
// @grant        GM_xmlhttpRequest
// @grant        unsafeWindow
// @grant        GM_addValueChangeListener
// @grant        GM_deleteValue
// @grant        GM_getValue
// @grant        GM_info
// @grant        GM_removeValueChangeListener
// @grant        GM_setValue
// @grant        GM_unregisterMenuCommand
// @grant        GM.setClipboard
// @grant        GM.notification
// @grant        GM.getValue
// @grant        GM.setValue
// @grant        GM.deleteValue
// @grant        GM.listValues
// @connect      *
// @compatible   chrome
// @compatible   firefox
// @compatible   edge
// @license      GPL-3.0-or-later
// @downloadURL  https://raw.githubusercontent.com/0-V-linuxdo/Bloom/refs/heads/v2/userscript/Bloom.update5.user.js
// @updateURL    https://raw.githubusercontent.com/0-V-linuxdo/Bloom/refs/heads/v2/userscript/Bloom.update5.user.js
// @inject-into  auto
// @sandbox      JavaScript
// @noframes     // @grant        unsafeWindow
// ==/UserScript==
/*!
# Bloom++ third-party and modification notices

Bloom++ and the embedded Userscript++ framework are distributed under GPL-3.0-or-later. Full GNU GPL version 3 is in LICENSE and is embedded verbatim in the production userscript after these notices.

Corresponding source: https://github.com/0-V-linuxdo/Bloom (branch v2) and the exact framework source https://github.com/0-V-linuxdo/UserscriptPP/tree/a2390fa39ea8387227aef920eccdad6e8a935061 . The immutable public framework archive and its digest are recorded in build-dependencies.json.

Bloom++ uses the pinned public Userscript++ archive as-is. The Bloom build invokes the framework compiler with `--site-dir` and does not modify, patch, or vendor a rewritten copy of framework `core/`. Publication packaging normalizes generated standalone source-origin comments and adds these notices; it does not change feature runtime tokens.

OpenAI / ChatGPT marks are not granted by the GPL. Bloom++ is independent and unofficial; no OpenAI permission, endorsement, sponsorship or affiliation is claimed.

The following original copyright and permission notices are preserved.

---

## Preact 10.29.8 (runtime)

Source: https://github.com/preactjs/preact/tree/10.29.8

The MIT License (MIT)

Copyright (c) 2015-present Jason Miller

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

---

## esbuild 0.25.10 (build tool; not application runtime)

Source: https://github.com/evanw/esbuild/tree/v0.25.10

MIT License

Copyright (c) 2020 Evan Wallace

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

---

## Lucide / Feather icon notices

Source: https://raw.githubusercontent.com/lucide-icons/lucide/main/LICENSE

ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

---
GNU GPL version 3 (verbatim license text)

                    GNU GENERAL PUBLIC LICENSE
                       Version 3, 29 June 2007

 Copyright (C) 2007 Free Software Foundation, Inc. <https://fsf.org/>
 Everyone is permitted to copy and distribute verbatim copies
 of this license document, but changing it is not allowed.

                            Preamble

  The GNU General Public License is a free, copyleft license for
software and other kinds of works.

  The licenses for most software and other practical works are designed
to take away your freedom to share and change the works.  By contrast,
the GNU General Public License is intended to guarantee your freedom to
share and change all versions of a program--to make sure it remains free
software for all its users.  We, the Free Software Foundation, use the
GNU General Public License for most of our software; it applies also to
any other work released this way by its authors.  You can apply it to
your programs, too.

  When we speak of free software, we are referring to freedom, not
price.  Our General Public Licenses are designed to make sure that you
have the freedom to distribute copies of free software (and charge for
them if you wish), that you receive source code or can get it if you
want it, that you can change the software or use pieces of it in new
free programs, and that you know you can do these things.

  To protect your rights, we need to prevent others from denying you
these rights or asking you to surrender the rights.  Therefore, you have
certain responsibilities if you distribute copies of the software, or if
you modify it: responsibilities to respect the freedom of others.

  For example, if you distribute copies of such a program, whether
gratis or for a fee, you must pass on to the recipients the same
freedoms that you received.  You must make sure that they, too, receive
or can get the source code.  And you must show them these terms so they
know their rights.

  Developers that use the GNU GPL protect your rights with two steps:
(1) assert copyright on the software, and (2) offer you this License
giving you legal permission to copy, distribute and/or modify it.

  For the developers' and authors' protection, the GPL clearly explains
that there is no warranty for this free software.  For both users' and
authors' sake, the GPL requires that modified versions be marked as
changed, so that their problems will not be attributed erroneously to
authors of previous versions.

  Some devices are designed to deny users access to install or run
modified versions of the software inside them, although the manufacturer
can do so.  This is fundamentally incompatible with the aim of
protecting users' freedom to change the software.  The systematic
pattern of such abuse occurs in the area of products for individuals to
use, which is precisely where it is most unacceptable.  Therefore, we
have designed this version of the GPL to prohibit the practice for those
products.  If such problems arise substantially in other domains, we
stand ready to extend this provision to those domains in future versions
of the GPL, as needed to protect the freedom of users.

  Finally, every program is threatened constantly by software patents.
States should not allow patents to restrict development and use of
software on general-purpose computers, but in those that do, we wish to
avoid the special danger that patents applied to a free program could
make it effectively proprietary.  To prevent this, the GPL assures that
patents cannot be used to render the program non-free.

  The precise terms and conditions for copying, distribution and
modification follow.

                       TERMS AND CONDITIONS

  0. Definitions.

  "This License" refers to version 3 of the GNU General Public License.

  "Copyright" also means copyright-like laws that apply to other kinds of
works, such as semiconductor masks.

  "The Program" refers to any copyrightable work licensed under this
License.  Each licensee is addressed as "you".  "Licensees" and
"recipients" may be individuals or organizations.

  To "modify" a work means to copy from or adapt all or part of the work
in a fashion requiring copyright permission, other than the making of an
exact copy.  The resulting work is called a "modified version" of the
earlier work or a work "based on" the earlier work.

  A "covered work" means either the unmodified Program or a work based
on the Program.

  To "propagate" a work means to do anything with it that, without
permission, would make you directly or secondarily liable for
infringement under applicable copyright law, except executing it on a
computer or modifying a private copy.  Propagation includes copying,
distribution (with or without modification), making available to the
public, and in some countries other activities as well.

  To "convey" a work means any kind of propagation that enables other
parties to make or receive copies.  Mere interaction with a user through
a computer network, with no transfer of a copy, is not conveying.

  An interactive user interface displays "Appropriate Legal Notices"
to the extent that it includes a convenient and prominently visible
feature that (1) displays an appropriate copyright notice, and (2)
tells the user that there is no warranty for the work (except to the
extent that warranties are provided), that licensees may convey the
work under this License, and how to view a copy of this License.  If
the interface presents a list of user commands or options, such as a
menu, a prominent item in the list meets this criterion.

  1. Source Code.

  The "source code" for a work means the preferred form of the work
for making modifications to it.  "Object code" means any non-source
form of a work.

  A "Standard Interface" means an interface that either is an official
standard defined by a recognized standards body, or, in the case of
interfaces specified for a particular programming language, one that
is widely used among developers working in that language.

  The "System Libraries" of an executable work include anything, other
than the work as a whole, that (a) is included in the normal form of
packaging a Major Component, but which is not part of that Major
Component, and (b) serves only to enable use of the work with that
Major Component, or to implement a Standard Interface for which an
implementation is available to the public in source code form.  A
"Major Component", in this context, means a major essential component
(kernel, window system, and so on) of the specific operating system
(if any) on which the executable work runs, or a compiler used to
produce the work, or an object code interpreter used to run it.

  The "Corresponding Source" for a work in object code form means all
the source code needed to generate, install, and (for an executable
work) run the object code and to modify the work, including scripts to
control those activities.  However, it does not include the work's
System Libraries, or general-purpose tools or generally available free
programs which are used unmodified in performing those activities but
which are not part of the work.  For example, Corresponding Source
includes interface definition files associated with source files for
the work, and the source code for shared libraries and dynamically
linked subprograms that the work is specifically designed to require,
such as by intimate data communication or control flow between those
subprograms and other parts of the work.

  The Corresponding Source need not include anything that users
can regenerate automatically from other parts of the Corresponding
Source.

  The Corresponding Source for a work in source code form is that
same work.

  2. Basic Permissions.

  All rights granted under this License are granted for the term of
copyright on the Program, and are irrevocable provided the stated
conditions are met.  This License explicitly affirms your unlimited
permission to run the unmodified Program.  The output from running a
covered work is covered by this License only if the output, given its
content, constitutes a covered work.  This License acknowledges your
rights of fair use or other equivalent, as provided by copyright law.

  You may make, run and propagate covered works that you do not
convey, without conditions so long as your license otherwise remains
in force.  You may convey covered works to others for the sole purpose
of having them make modifications exclusively for you, or provide you
with facilities for running those works, provided that you comply with
the terms of this License in conveying all material for which you do
not control copyright.  Those thus making or running the covered works
for you must do so exclusively on your behalf, under your direction
and control, on terms that prohibit them from making any copies of
your copyrighted material outside their relationship with you.

  Conveying under any other circumstances is permitted solely under
the conditions stated below.  Sublicensing is not allowed; section 10
makes it unnecessary.

  3. Protecting Users' Legal Rights From Anti-Circumvention Law.

  No covered work shall be deemed part of an effective technological
measure under any applicable law fulfilling obligations under article
11 of the WIPO copyright treaty adopted on 20 December 1996, or
similar laws prohibiting or restricting circumvention of such
measures.

  When you convey a covered work, you waive any legal power to forbid
circumvention of technological measures to the extent such circumvention
is effected by exercising rights under this License with respect to
the covered work, and you disclaim any intention to limit operation or
modification of the work as a means of enforcing, against the work's
users, your or third parties' legal rights to forbid circumvention of
technological measures.

  4. Conveying Verbatim Copies.

  You may convey verbatim copies of the Program's source code as you
receive it, in any medium, provided that you conspicuously and
appropriately publish on each copy an appropriate copyright notice;
keep intact all notices stating that this License and any
non-permissive terms added in accord with section 7 apply to the code;
keep intact all notices of the absence of any warranty; and give all
recipients a copy of this License along with the Program.

  You may charge any price or no price for each copy that you convey,
and you may offer support or warranty protection for a fee.

  5. Conveying Modified Source Versions.

  You may convey a work based on the Program, or the modifications to
produce it from the Program, in the form of source code under the
terms of section 4, provided that you also meet all of these conditions:

    a) The work must carry prominent notices stating that you modified
    it, and giving a relevant date.

    b) The work must carry prominent notices stating that it is
    released under this License and any conditions added under section
    7.  This requirement modifies the requirement in section 4 to
    "keep intact all notices".

    c) You must license the entire work, as a whole, under this
    License to anyone who comes into possession of a copy.  This
    License will therefore apply, along with any applicable section 7
    additional terms, to the whole of the work, and all its parts,
    regardless of how they are packaged.  This License gives no
    permission to license the work in any other way, but it does not
    invalidate such permission if you have separately received it.

    d) If the work has interactive user interfaces, each must display
    Appropriate Legal Notices; however, if the Program has interactive
    interfaces that do not display Appropriate Legal Notices, your
    work need not make them do so.

  A compilation of a covered work with other separate and independent
works, which are not by their nature extensions of the covered work,
and which are not combined with it such as to form a larger program,
in or on a volume of a storage or distribution medium, is called an
"aggregate" if the compilation and its resulting copyright are not
used to limit the access or legal rights of the compilation's users
beyond what the individual works permit.  Inclusion of a covered work
in an aggregate does not cause this License to apply to the other
parts of the aggregate.

  6. Conveying Non-Source Forms.

  You may convey a covered work in object code form under the terms
of sections 4 and 5, provided that you also convey the
machine-readable Corresponding Source under the terms of this License,
in one of these ways:

    a) Convey the object code in, or embodied in, a physical product
    (including a physical distribution medium), accompanied by the
    Corresponding Source fixed on a durable physical medium
    customarily used for software interchange.

    b) Convey the object code in, or embodied in, a physical product
    (including a physical distribution medium), accompanied by a
    written offer, valid for at least three years and valid for as
    long as you offer spare parts or customer support for that product
    model, to give anyone who possesses the object code either (1) a
    copy of the Corresponding Source for all the software in the
    product that is covered by this License, on a durable physical
    medium customarily used for software interchange, for a price no
    more than your reasonable cost of physically performing this
    conveying of source, or (2) access to copy the
    Corresponding Source from a network server at no charge.

    c) Convey individual copies of the object code with a copy of the
    written offer to provide the Corresponding Source.  This
    alternative is allowed only occasionally and noncommercially, and
    only if you received the object code with such an offer, in accord
    with subsection 6b.

    d) Convey the object code by offering access from a designated
    place (gratis or for a charge), and offer equivalent access to the
    Corresponding Source in the same way through the same place at no
    further charge.  You need not require recipients to copy the
    Corresponding Source along with the object code.  If the place to
    copy the object code is a network server, the Corresponding Source
    may be on a different server (operated by you or a third party)
    that supports equivalent copying facilities, provided you maintain
    clear directions next to the object code saying where to find the
    Corresponding Source.  Regardless of what server hosts the
    Corresponding Source, you remain obligated to ensure that it is
    available for as long as needed to satisfy these requirements.

    e) Convey the object code using peer-to-peer transmission, provided
    you inform other peers where the object code and Corresponding
    Source of the work are being offered to the general public at no
    charge under subsection 6d.

  A separable portion of the object code, whose source code is excluded
from the Corresponding Source as a System Library, need not be
included in conveying the object code work.

  A "User Product" is either (1) a "consumer product", which means any
tangible personal property which is normally used for personal, family,
or household purposes, or (2) anything designed or sold for incorporation
into a dwelling.  In determining whether a product is a consumer product,
doubtful cases shall be resolved in favor of coverage.  For a particular
product received by a particular user, "normally used" refers to a
typical or common use of that class of product, regardless of the status
of the particular user or of the way in which the particular user
actually uses, or expects or is expected to use, the product.  A product
is a consumer product regardless of whether the product has substantial
commercial, industrial or non-consumer uses, unless such uses represent
the only significant mode of use of the product.

  "Installation Information" for a User Product means any methods,
procedures, authorization keys, or other information required to install
and execute modified versions of a covered work in that User Product from
a modified version of its Corresponding Source.  The information must
suffice to ensure that the continued functioning of the modified object
code is in no case prevented or interfered with solely because
modification has been made.

  If you convey an object code work under this section in, or with, or
specifically for use in, a User Product, and the conveying occurs as
part of a transaction in which the right of possession and use of the
User Product is transferred to the recipient in perpetuity or for a
fixed term (regardless of how the transaction is characterized), the
Corresponding Source conveyed under this section must be accompanied
by the Installation Information.  But this requirement does not apply
if neither you nor any third party retains the ability to install
modified object code on the User Product (for example, the work has
been installed in ROM).

  The requirement to provide Installation Information does not include a
requirement to continue to provide support service, warranty, or updates
for a work that has been modified or installed by the recipient, or for
the User Product in which it has been modified or installed.  Access to a
network may be denied when the modification itself materially and
adversely affects the operation of the network or violates the rules and
protocols for communication across the network.

  Corresponding Source conveyed, and Installation Information provided,
in accord with this section must be in a format that is publicly
documented (and with an implementation available to the public in
source code form), and must require no special password or key for
unpacking, reading or copying.

  7. Additional Terms.

  "Additional permissions" are terms that supplement the terms of this
License by making exceptions from one or more of its conditions.
Additional permissions that are applicable to the entire Program shall
be treated as though they were included in this License, to the extent
that they are valid under applicable law.  If additional permissions
apply only to part of the Program, that part may be used separately
under those permissions, but the entire Program remains governed by
this License without regard to the additional permissions.

  When you convey a copy of a covered work, you may at your option
remove any additional permissions from that copy, or from any part of
it.  (Additional permissions may be written to require their own
removal in certain cases when you modify the work.)  You may place
additional permissions on material, added by you to a covered work,
for which you have or can give appropriate copyright permission.

  Notwithstanding any other provision of this License, for material you
add to a covered work, you may (if authorized by the copyright holders of
that material) supplement the terms of this License with terms:

    a) Disclaiming warranty or limiting liability differently from the
    terms of sections 15 and 16 of this License; or

    b) Requiring preservation of specified reasonable legal notices or
    author attributions in that material or in the Appropriate Legal
    Notices displayed by works containing it; or

    c) Prohibiting misrepresentation of the origin of that material, or
    requiring that modified versions of such material be marked in
    reasonable ways as different from the original version; or

    d) Limiting the use for publicity purposes of names of licensors or
    authors of the material; or

    e) Declining to grant rights under trademark law for use of some
    trade names, trademarks, or service marks; or

    f) Requiring indemnification of licensors and authors of that
    material by anyone who conveys the material (or modified versions of
    it) with contractual assumptions of liability to the recipient, for
    any liability that these contractual assumptions directly impose on
    those licensors and authors.

  All other non-permissive additional terms are considered "further
restrictions" within the meaning of section 10.  If the Program as you
received it, or any part of it, contains a notice stating that it is
governed by this License along with a term that is a further
restriction, you may remove that term.  If a license document contains
a further restriction but permits relicensing or conveying under this
License, you may add to a covered work material governed by the terms
of that license document, provided that the further restriction does
not survive such relicensing or conveying.

  If you add terms to a covered work in accord with this section, you
must place, in the relevant source files, a statement of the
additional terms that apply to those files, or a notice indicating
where to find the applicable terms.

  Additional terms, permissive or non-permissive, may be stated in the
form of a separately written license, or stated as exceptions;
the above requirements apply either way.

  8. Termination.

  You may not propagate or modify a covered work except as expressly
provided under this License.  Any attempt otherwise to propagate or
modify it is void, and will automatically terminate your rights under
this License (including any patent licenses granted under the third
paragraph of section 11).

  However, if you cease all violation of this License, then your
license from a particular copyright holder is reinstated (a)
provisionally, unless and until the copyright holder explicitly and
finally terminates your license, and (b) permanently, if the copyright
holder fails to notify you of the violation by some reasonable means
prior to 60 days after the cessation.

  Moreover, your license from a particular copyright holder is
reinstated permanently if the copyright holder notifies you of the
violation by some reasonable means, this is the first time you have
received notice of violation of this License (for any work) from that
copyright holder, and you cure the violation prior to 30 days after
your receipt of the notice.

  Termination of your rights under this section does not terminate the
licenses of parties who have received copies or rights from you under
this License.  If your rights have been terminated and not permanently
reinstated, you do not qualify to receive new licenses for the same
material under section 10.

  9. Acceptance Not Required for Having Copies.

  You are not required to accept this License in order to receive or
run a copy of the Program.  Ancillary propagation of a covered work
occurring solely as a consequence of using peer-to-peer transmission
to receive a copy likewise does not require acceptance.  However,
nothing other than this License grants you permission to propagate or
modify any covered work.  These actions infringe copyright if you do
not accept this License.  Therefore, by modifying or propagating a
covered work, you indicate your acceptance of this License to do so.

  10. Automatic Licensing of Downstream Recipients.

  Each time you convey a covered work, the recipient automatically
receives a license from the original licensors, to run, modify and
propagate that work, subject to this License.  You are not responsible
for enforcing compliance by third parties with this License.

  An "entity transaction" is a transaction transferring control of an
organization, or substantially all assets of one, or subdividing an
organization, or merging organizations.  If propagation of a covered
work results from an entity transaction, each party to that
transaction who receives a copy of the work also receives whatever
licenses to the work the party's predecessor in interest had or could
give under the previous paragraph, plus a right to possession of the
Corresponding Source of the work from the predecessor in interest, if
the predecessor has it or can get it with reasonable efforts.

  You may not impose any further restrictions on the exercise of the
rights granted or affirmed under this License.  For example, you may
not impose a license fee, royalty, or other charge for exercise of
rights granted under this License, and you may not initiate litigation
(including a cross-claim or counterclaim in a lawsuit) alleging that
any patent claim is infringed by making, using, selling, offering for
sale, or importing the Program or any portion of it.

  11. Patents.

  A "contributor" is a copyright holder who authorizes use under this
License of the Program or a work on which the Program is based.  The
work thus licensed is called the contributor's "contributor version".

  A contributor's "essential patent claims" are all patent claims
owned or controlled by the contributor, whether already acquired or
hereafter acquired, that would be infringed by some manner, permitted
by this License, of making, using, or selling its contributor version,
but do not include claims that would be infringed only as a
consequence of further modification of the contributor version.  For
purposes of this definition, "control" includes the right to grant
patent sublicenses in a manner consistent with the requirements of
this License.

  Each contributor grants you a non-exclusive, worldwide, royalty-free
patent license under the contributor's essential patent claims, to
make, use, sell, offer for sale, import and otherwise run, modify and
propagate the contents of its contributor version.

  In the following three paragraphs, a "patent license" is any express
agreement or commitment, however denominated, not to enforce a patent
(such as an express permission to practice a patent or covenant not to
sue for patent infringement).  To "grant" such a patent license to a
party means to make such an agreement or commitment not to enforce a
patent against the party.

  If you convey a covered work, knowingly relying on a patent license,
and the Corresponding Source of the work is not available for anyone
to copy, free of charge and under the terms of this License, through a
publicly available network server or other readily accessible means,
then you must either (1) cause the Corresponding Source to be so
available, or (2) arrange to deprive yourself of the benefit of the
patent license for this particular work, or (3) arrange, in a manner
consistent with the requirements of this License, to extend the patent
license to downstream recipients.  "Knowingly relying" means you have
actual knowledge that, but for the patent license, your conveying the
covered work in a country, or your recipient's use of the covered work
in a country, would infringe one or more identifiable patents in that
country that you have reason to believe are valid.

  If, pursuant to or in connection with a single transaction or
arrangement, you convey, or propagate by procuring conveyance of, a
covered work, and grant a patent license to some of the parties
receiving the covered work authorizing them to use, propagate, modify
or convey a specific copy of the covered work, then the patent license
you grant is automatically extended to all recipients of the covered
work and works based on it.

  A patent license is "discriminatory" if it does not include within
the scope of its coverage, prohibits the exercise of, or is
conditioned on the non-exercise of one or more of the rights that are
specifically granted under this License.  You may not convey a covered
work if you are a party to an arrangement with a third party that is
in the business of distributing software, under which you make payment
to the third party based on the extent of your activity of conveying
the work, and under which the third party grants, to any of the
parties who would receive the covered work from you, a discriminatory
patent license (a) in connection with copies of the covered work
conveyed by you (or copies made from those copies), or (b) primarily
for and in connection with specific products or compilations that
contain the covered work, unless you entered into that arrangement,
or that patent license was granted, prior to 28 March 2007.

  Nothing in this License shall be construed as excluding or limiting
any implied license or other defenses to infringement that may
otherwise be available to you under applicable patent law.

  12. No Surrender of Others' Freedom.

  If conditions are imposed on you (whether by court order, agreement or
otherwise) that contradict the conditions of this License, they do not
excuse you from the conditions of this License.  If you cannot convey a
covered work so as to satisfy simultaneously your obligations under this
License and any other pertinent obligations, then as a consequence you may
not convey it at all.  For example, if you agree to terms that obligate you
to collect a royalty for further conveying from those to whom you convey
the Program, the only way you could satisfy both those terms and this
License would be to refrain entirely from conveying the Program.

  13. Use with the GNU Affero General Public License.

  Notwithstanding any other provision of this License, you have
permission to link or combine any covered work with a work licensed
under version 3 of the GNU Affero General Public License into a single
combined work, and to convey the resulting work.  The terms of this
License will continue to apply to the part which is the covered work,
but the special requirements of the GNU Affero General Public License,
section 13, concerning interaction through a network will apply to the
combination as such.

  14. Revised Versions of this License.

  The Free Software Foundation may publish revised and/or new versions of
the GNU General Public License from time to time.  Such new versions will
be similar in spirit to the present version, but may differ in detail to
address new problems or concerns.

  Each version is given a distinguishing version number.  If the
Program specifies that a certain numbered version of the GNU General
Public License "or any later version" applies to it, you have the
option of following the terms and conditions either of that numbered
version or of any later version published by the Free Software
Foundation.  If the Program does not specify a version number of the
GNU General Public License, you may choose any version ever published
by the Free Software Foundation.

  If the Program specifies that a proxy can decide which future
versions of the GNU General Public License can be used, that proxy's
public statement of acceptance of a version permanently authorizes you
to choose that version for the Program.

  Later license versions may give you additional or different
permissions.  However, no additional obligations are imposed on any
author or copyright holder as a result of your choosing to follow a
later version.

  15. Disclaimer of Warranty.

  THERE IS NO WARRANTY FOR THE PROGRAM, TO THE EXTENT PERMITTED BY
APPLICABLE LAW.  EXCEPT WHEN OTHERWISE STATED IN WRITING THE COPYRIGHT
HOLDERS AND/OR OTHER PARTIES PROVIDE THE PROGRAM "AS IS" WITHOUT WARRANTY
OF ANY KIND, EITHER EXPRESSED OR IMPLIED, INCLUDING, BUT NOT LIMITED TO,
THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR
PURPOSE.  THE ENTIRE RISK AS TO THE QUALITY AND PERFORMANCE OF THE PROGRAM
IS WITH YOU.  SHOULD THE PROGRAM PROVE DEFECTIVE, YOU ASSUME THE COST OF
ALL NECESSARY SERVICING, REPAIR OR CORRECTION.

  16. Limitation of Liability.

  IN NO EVENT UNLESS REQUIRED BY APPLICABLE LAW OR AGREED TO IN WRITING
WILL ANY COPYRIGHT HOLDER, OR ANY OTHER PARTY WHO MODIFIES AND/OR CONVEYS
THE PROGRAM AS PERMITTED ABOVE, BE LIABLE TO YOU FOR DAMAGES, INCLUDING ANY
GENERAL, SPECIAL, INCIDENTAL OR CONSEQUENTIAL DAMAGES ARISING OUT OF THE
USE OR INABILITY TO USE THE PROGRAM (INCLUDING BUT NOT LIMITED TO LOSS OF
DATA OR DATA BEING RENDERED INACCURATE OR LOSSES SUSTAINED BY YOU OR THIRD
PARTIES OR A FAILURE OF THE PROGRAM TO OPERATE WITH ANY OTHER PROGRAMS),
EVEN IF SUCH HOLDER OR OTHER PARTY HAS BEEN ADVISED OF THE POSSIBILITY OF
SUCH DAMAGES.

  17. Interpretation of Sections 15 and 16.

  If the disclaimer of warranty and limitation of liability provided
above cannot be given local legal effect according to their terms,
reviewing courts shall apply local law that most closely approximates
an absolute waiver of all civil liability in connection with the
Program, unless a warranty or assumption of liability accompanies a
copy of the Program in return for a fee.

                     END OF TERMS AND CONDITIONS

            How to Apply These Terms to Your New Programs

  If you develop a new program, and you want it to be of the greatest
possible use to the public, the best way to achieve this is to make it
free software which everyone can redistribute and change under these terms.

  To do so, attach the following notices to the program.  It is safest
to attach them to the start of each source file to most effectively
state the exclusion of warranty; and each file should have at least
the "copyright" line and a pointer to where the full notice is found.

    <one line to give the program's name and a brief idea of what it does.>
    Copyright (C) <year>  <name of author>

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU General Public License as published by
    the Free Software Foundation, either version 3 of the License, or
    (at your option) any later version.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU General Public License for more details.

    You should have received a copy of the GNU General Public License
    along with this program.  If not, see <https://www.gnu.org/licenses/>.

Also add information on how to contact you by electronic and paper mail.

  If the program does terminal interaction, make it output a short
notice like this when it starts in an interactive mode:

    <program>  Copyright (C) <year>  <name of author>
    This program comes with ABSOLUTELY NO WARRANTY; for details type `show w'.
    This is free software, and you are welcome to redistribute it
    under certain conditions; type `show c' for details.

The hypothetical commands `show w' and `show c' should show the appropriate
parts of the General Public License.  Of course, your program's commands
might be different; for a GUI interface, you would use an "about box".

  You should also get your employer (if you work as a programmer) or school,
if any, to sign a "copyright disclaimer" for the program, if necessary.
For more information on this, and how to apply and follow the GNU GPL, see
<https://www.gnu.org/licenses/>.

  The GNU General Public License does not permit incorporating your program
into proprietary programs.  If your program is a subroutine library, you
may consider it more useful to permit linking proprietary applications with
the library.  If this is what you want to do, use the GNU Lesser General
Public License instead of this License.  But first, please read
<https://www.gnu.org/licenses/why-not-lgpl.html>.
*/

"use strict";
(() => {
  var __defProp = Object.defineProperty;
  var __export = (target2, all) => {
    for (var name in all)
      __defProp(target2, name, { get: all[name], enumerable: true });
  };

  // <define:__USPP_CHANGELOG__>
  var define_USPP_CHANGELOG_default = [];

  // <define:__USPP_CONNECT__>
  var define_USPP_CONNECT_default = ["*"];

  // <define:__USPP_SCRIPT__>
  var define_USPP_SCRIPT_default = { id: "bloom", name: "Bloom++", global: null, supportURL: "https://github.com/0-V-linuxdo/Bloom/issues" };

  // <define:__USPP_SITES__>
  var define_USPP_SITES_default = ["chatgpt"];

  // .build-deps/UserscriptPP/node_modules/preact/compat/dist/compat.module.js
  var compat_module_exports = {};
  __export(compat_module_exports, {
    Children: () => L2,
    Component: () => C,
    Fragment: () => S,
    PureComponent: () => M2,
    StrictMode: () => S,
    Suspense: () => P3,
    SuspenseList: () => B3,
    __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: () => an,
    cloneElement: () => mn,
    createContext: () => X,
    createElement: () => k,
    createFactory: () => sn,
    createPortal: () => $2,
    createRef: () => M,
    default: () => gn,
    findDOMNode: () => yn,
    flushSync: () => bn,
    forwardRef: () => D3,
    hydrate: () => tn,
    isElement: () => Sn,
    isFragment: () => vn,
    isMemo: () => dn,
    isValidElement: () => hn,
    lazy: () => z3,
    memo: () => N2,
    render: () => nn,
    startTransition: () => x3,
    unmountComponentAtNode: () => pn,
    unstable_batchedUpdates: () => _n,
    useCallback: () => q2,
    useContext: () => x2,
    useDebugValue: () => P2,
    useDeferredValue: () => w3,
    useEffect: () => h3,
    useErrorBoundary: () => b2,
    useId: () => g2,
    useImperativeHandle: () => F2,
    useInsertionEffect: () => I2,
    useLayoutEffect: () => _2,
    useMemo: () => T2,
    useReducer: () => y2,
    useRef: () => A2,
    useState: () => d2,
    useSyncExternalStore: () => C3,
    useTransition: () => k3,
    version: () => cn
  });

  // .build-deps/UserscriptPP/node_modules/preact/dist/preact.module.js
  var n;
  var l;
  var u;
  var t;
  var i;
  var r;
  var o;
  var e;
  var f;
  var c;
  var a;
  var s;
  var h2;
  var p;
  var v;
  var y;
  var d = {};
  var w = [];
  var _ = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i;
  var g = Array.isArray;
  function m(n2, l3) {
    for (var u3 in l3) n2[u3] = l3[u3];
    return n2;
  }
  function b(n2) {
    n2 && n2.parentNode && n2.parentNode.removeChild(n2);
  }
  function k(l3, u3, t3) {
    var i3, r3, o3, e3 = {};
    for (o3 in u3) "key" == o3 ? i3 = u3[o3] : "ref" == o3 ? r3 = u3[o3] : e3[o3] = u3[o3];
    if (arguments.length > 2 && (e3.children = arguments.length > 3 ? n.call(arguments, 2) : t3), "function" == typeof l3 && null != l3.defaultProps) for (o3 in l3.defaultProps) void 0 === e3[o3] && (e3[o3] = l3.defaultProps[o3]);
    return x(l3, e3, i3, r3, null);
  }
  function x(n2, t3, i3, r3, o3) {
    var e3 = { type: n2, props: t3, key: i3, ref: r3, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: null == o3 ? ++u : o3, __i: -1, __u: 0 };
    return null == o3 && null != l.vnode && l.vnode(e3), e3;
  }
  function M() {
    return { current: null };
  }
  function S(n2) {
    return n2.children;
  }
  function C(n2, l3) {
    this.props = n2, this.context = l3;
  }
  function $(n2, l3) {
    if (null == l3) return n2.__ ? $(n2.__, n2.__i + 1) : null;
    for (var u3; l3 < n2.__k.length; l3++) if (null != (u3 = n2.__k[l3]) && null != u3.__e) return u3.__e;
    return "function" == typeof n2.type ? $(n2) : null;
  }
  function I(n2) {
    if (n2.__P && n2.__d) {
      var u3 = n2.__v, t3 = u3.__e, i3 = [], r3 = [], o3 = m({}, u3);
      o3.__v = u3.__v + 1, l.vnode && l.vnode(o3), q(n2.__P, o3, u3, n2.__n, n2.__P.namespaceURI, 32 & u3.__u ? [t3] : null, i3, null == t3 ? $(u3) : t3, !!(32 & u3.__u), r3), o3.__v = u3.__v, o3.__.__k[o3.__i] = o3, D(i3, o3, r3), u3.__e = u3.__ = null, o3.__e != t3 && P(o3);
    }
  }
  function P(n2) {
    if (null != (n2 = n2.__) && null != n2.__c) return n2.__e = n2.__c.base = null, n2.__k.some(function(l3) {
      if (null != l3 && null != l3.__e) return n2.__e = n2.__c.base = l3.__e;
    }), P(n2);
  }
  function A(n2) {
    (!n2.__d && (n2.__d = true) && i.push(n2) && !H.__r++ || r != l.debounceRendering) && ((r = l.debounceRendering) || o)(H);
  }
  function H() {
    try {
      for (var n2, l3 = 1; i.length; ) i.length > l3 && i.sort(e), n2 = i.shift(), l3 = i.length, I(n2);
    } finally {
      i.length = H.__r = 0;
    }
  }
  function L(n2, l3, u3, t3, i3, r3, o3, e3, f3, c3, a3) {
    var s3, h5, p3, v3, y3, _3, g5 = t3 && t3.__k || w, m3 = l3.length;
    for (f3 = T(u3, l3, g5, f3, m3), s3 = 0; s3 < m3; s3++) null != (p3 = u3.__k[s3]) && (h5 = -1 != p3.__i && g5[p3.__i] || d, p3.__i = s3, _3 = q(n2, p3, h5, i3, r3, o3, e3, f3, c3, a3), v3 = p3.__e, p3.ref && h5.ref != p3.ref && (h5.ref && J(h5.ref, null, p3), a3.push(p3.ref, p3.__c || v3, p3)), null == y3 && null != v3 && (y3 = v3), 4 & p3.__u ? (f3 = j(p3, f3, n2), h5.__e && (h5.__e = null)) : "function" == typeof p3.type && void 0 !== _3 ? f3 = _3 : v3 && (f3 = v3.nextSibling), p3.__u &= -7);
    return u3.__e = y3, f3;
  }
  function T(n2, l3, u3, t3, i3) {
    var r3, o3, e3, f3, c3, a3 = u3.length, s3 = a3, h5 = 0;
    for (n2.__k = new Array(i3), r3 = 0; r3 < i3; r3++) null != (o3 = l3[r3]) && "boolean" != typeof o3 && "function" != typeof o3 ? ("string" == typeof o3 || "number" == typeof o3 || "bigint" == typeof o3 || o3.constructor == String ? o3 = n2.__k[r3] = x(null, o3, null, null, null) : g(o3) ? o3 = n2.__k[r3] = x(S, { children: o3 }, null, null, null) : void 0 === o3.constructor && o3.__b > 0 ? o3 = n2.__k[r3] = x(o3.type, o3.props, o3.key, o3.ref ? o3.ref : null, o3.__v) : n2.__k[r3] = o3, f3 = r3 + h5, o3.__ = n2, o3.__b = n2.__b + 1, e3 = null, -1 != (c3 = o3.__i = O(o3, u3, f3, s3)) && (s3--, (e3 = u3[c3]) && (e3.__u |= 2)), null == e3 || null == e3.__v ? (-1 == c3 && (i3 > a3 ? h5-- : i3 < a3 && h5++), "function" != typeof o3.type && (o3.__u |= 4)) : c3 != f3 && (c3 == f3 - 1 ? h5-- : c3 == f3 + 1 ? h5++ : (c3 > f3 ? h5-- : h5++, o3.__u |= 4))) : n2.__k[r3] = null;
    if (s3) for (r3 = 0; r3 < a3; r3++) null != (e3 = u3[r3]) && 0 == (2 & e3.__u) && (e3.__e == t3 && (t3 = $(e3)), K(e3, e3));
    return t3;
  }
  function j(n2, l3, u3) {
    var t3, i3;
    if ("function" == typeof n2.type) {
      for (t3 = n2.__k, i3 = 0; t3 && i3 < t3.length; i3++) t3[i3] && (t3[i3].__ = n2, l3 = j(t3[i3], l3, u3));
      return l3;
    }
    n2.__e != l3 && (l3 && n2.type && !l3.parentNode && (l3 = $(n2)), l3 = u3.insertBefore(n2.__e, l3 || null));
    do {
      l3 = l3 && l3.nextSibling;
    } while (null != l3 && 8 == l3.nodeType);
    return l3;
  }
  function F(n2, l3) {
    return l3 = l3 || [], null == n2 || "boolean" == typeof n2 || (g(n2) ? n2.some(function(n3) {
      F(n3, l3);
    }) : l3.push(n2)), l3;
  }
  function O(n2, l3, u3, t3) {
    var i3, r3, o3, e3 = n2.key, f3 = n2.type, c3 = l3[u3], a3 = null != c3 && 0 == (2 & c3.__u);
    if (null === c3 && null == e3 || a3 && e3 == c3.key && f3 == c3.type) return u3;
    if (t3 > (a3 ? 1 : 0)) {
      for (i3 = u3 - 1, r3 = u3 + 1; i3 >= 0 || r3 < l3.length; ) if (null != (c3 = l3[o3 = i3 >= 0 ? i3-- : r3++]) && 0 == (2 & c3.__u) && e3 == c3.key && f3 == c3.type) return o3;
    }
    return -1;
  }
  function z(n2, l3, u3) {
    "-" == l3[0] ? n2.setProperty(l3, null == u3 ? "" : u3) : n2[l3] = null == u3 ? "" : "number" != typeof u3 || _.test(l3) ? u3 : u3 + "px";
  }
  function N(n2, l3, u3, t3, i3) {
    var r3, o3;
    n: if ("style" == l3) if ("string" == typeof u3) n2.style.cssText = u3;
    else {
      if ("string" == typeof t3 && (n2.style.cssText = t3 = ""), t3) for (l3 in t3) u3 && l3 in u3 || z(n2.style, l3, "");
      if (u3) for (l3 in u3) t3 && u3[l3] == t3[l3] || z(n2.style, l3, u3[l3]);
    }
    else if ("o" == l3[0] && "n" == l3[1]) r3 = l3 != (l3 = l3.replace(s, "$1")), o3 = l3.toLowerCase(), l3 = o3 in n2 || "onFocusOut" == l3 || "onFocusIn" == l3 ? o3.slice(2) : l3.slice(2), n2.l || (n2.l = {}), n2.l[l3 + r3] = u3, u3 ? t3 ? u3[a] = t3[a] : (u3[a] = h2, n2.addEventListener(l3, r3 ? v : p, r3)) : n2.removeEventListener(l3, r3 ? v : p, r3);
    else {
      if ("http://www.w3.org/2000/svg" == i3) l3 = l3.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
      else if ("width" != l3 && "height" != l3 && "href" != l3 && "list" != l3 && "form" != l3 && "tabIndex" != l3 && "download" != l3 && "rowSpan" != l3 && "colSpan" != l3 && "role" != l3 && "popover" != l3 && l3 in n2) try {
        n2[l3] = null == u3 ? "" : u3;
        break n;
      } catch (n3) {
      }
      "function" == typeof u3 || (null == u3 || false === u3 && "-" != l3[4] ? n2.removeAttribute(l3) : n2.setAttribute(l3, "popover" == l3 && 1 == u3 ? "" : u3));
    }
  }
  function V(n2) {
    return function(u3) {
      if (this.l) {
        var t3 = this.l[u3.type + n2];
        if (null == u3[c]) u3[c] = h2++;
        else if (u3[c] < t3[a]) return;
        return t3(l.event ? l.event(u3) : u3);
      }
    };
  }
  function q(n2, u3, t3, i3, r3, o3, e3, f3, c3, a3) {
    var s3, h5, p3, v3, y3, d3, _3, k4, x4, M3, I3, P4, A4, H3, T4, j4, F4 = u3.type;
    if (void 0 !== u3.constructor) return null;
    128 & t3.__u && (c3 = !!(32 & t3.__u), o3 = [f3 = u3.__e = t3.__e]), (s3 = l.__b) && s3(u3);
    n: if ("function" == typeof F4) {
      h5 = e3.length;
      try {
        if (x4 = u3.props, M3 = F4.prototype && F4.prototype.render, I3 = (s3 = F4.contextType) && i3[s3.__c], P4 = s3 ? I3 ? I3.props.value : s3.__ : i3, t3.__c ? k4 = (p3 = u3.__c = t3.__c).__ = p3.__E : (M3 ? u3.__c = p3 = new F4(x4, P4) : (u3.__c = p3 = new C(x4, P4), p3.constructor = F4, p3.render = Q), I3 && I3.sub(p3), p3.state || (p3.state = {}), p3.__n = i3, v3 = p3.__d = true, p3.__h = [], p3._sb = []), M3 && null == p3.__s && (p3.__s = p3.state), M3 && null != F4.getDerivedStateFromProps && (p3.__s == p3.state && (p3.__s = m({}, p3.__s)), m(p3.__s, F4.getDerivedStateFromProps(x4, p3.__s))), y3 = p3.props, d3 = p3.state, p3.__v = u3, v3) M3 && null == F4.getDerivedStateFromProps && null != p3.componentWillMount && p3.componentWillMount(), M3 && null != p3.componentDidMount && p3.__h.push(p3.componentDidMount);
        else {
          if (M3 && null == F4.getDerivedStateFromProps && x4 !== y3 && null != p3.componentWillReceiveProps && p3.componentWillReceiveProps(x4, P4), u3.__v == t3.__v || !p3.__e && null != p3.shouldComponentUpdate && false === p3.shouldComponentUpdate(x4, p3.__s, P4)) {
            u3.__v != t3.__v && (p3.props = x4, p3.state = p3.__s, p3.__d = false), u3.__e = t3.__e, u3.__k = t3.__k, u3.__k.some(function(n3) {
              n3 && (n3.__ = u3);
            }), w.push.apply(p3.__h, p3._sb), p3._sb = [], p3.__h.length && e3.push(p3), f3 = $(t3);
            break n;
          }
          null != p3.componentWillUpdate && p3.componentWillUpdate(x4, p3.__s, P4), M3 && null != p3.componentDidUpdate && p3.__h.push(function() {
            p3.componentDidUpdate(y3, d3, _3);
          });
        }
        if (p3.context = P4, p3.props = x4, p3.__P = n2, p3.__e = false, A4 = l.__r, H3 = 0, M3) p3.state = p3.__s, p3.__d = false, A4 && A4(u3), s3 = p3.render(p3.props, p3.state, p3.context), w.push.apply(p3.__h, p3._sb), p3._sb = [];
        else do {
          p3.__d = false, A4 && A4(u3), s3 = p3.render(p3.props, p3.state, p3.context), p3.state = p3.__s;
        } while (p3.__d && ++H3 < 25);
        p3.state = p3.__s, null != p3.getChildContext && (i3 = m(m({}, i3), p3.getChildContext())), M3 && !v3 && null != p3.getSnapshotBeforeUpdate && (_3 = p3.getSnapshotBeforeUpdate(y3, d3)), T4 = null != s3 && s3.type === S && null == s3.key ? E(s3.props.children) : s3, f3 = L(n2, g(T4) ? T4 : [T4], u3, t3, i3, r3, o3, e3, f3, c3, a3), p3.base = u3.__e, u3.__u &= -161, p3.__h.length && e3.push(p3), k4 && (p3.__E = p3.__ = null);
      } catch (n3) {
        if (e3.length = h5, u3.__v = null, c3 || null != o3) {
          if (n3.then) {
            for (u3.__u |= c3 ? 160 : 128; f3 && 8 == f3.nodeType && f3.nextSibling; ) f3 = f3.nextSibling;
            null != o3 && (o3[o3.indexOf(f3)] = null), u3.__e = f3;
          } else if (null != o3) for (j4 = o3.length; j4--; ) b(o3[j4]);
        } else u3.__e = t3.__e;
        null == u3.__k && (u3.__k = t3.__k || []), n3.then || B(u3), l.__e(n3, u3, t3);
      }
    } else null == o3 && u3.__v == t3.__v ? (u3.__k = t3.__k, u3.__e = t3.__e) : f3 = u3.__e = G(t3.__e, u3, t3, i3, r3, o3, e3, c3, a3);
    return (s3 = l.diffed) && s3(u3), 128 & u3.__u ? void 0 : f3;
  }
  function B(n2) {
    n2 && (n2.__c && (n2.__c.__e = true), n2.__k && n2.__k.some(B));
  }
  function D(n2, u3, t3) {
    for (var i3 = 0; i3 < t3.length; i3++) J(t3[i3], t3[++i3], t3[++i3]);
    l.__c && l.__c(u3, n2), n2.some(function(u4) {
      try {
        n2 = u4.__h, u4.__h = [], n2.some(function(n3) {
          n3.call(u4);
        });
      } catch (n3) {
        l.__e(n3, u4.__v);
      }
    });
  }
  function E(n2) {
    return "object" != typeof n2 || null == n2 || n2.__b > 0 ? n2 : g(n2) ? n2.map(E) : void 0 !== n2.constructor ? null : m({}, n2);
  }
  function G(u3, t3, i3, r3, o3, e3, f3, c3, a3) {
    var s3, h5, p3, v3, y3, w4, _3, m3 = i3.props || d, k4 = t3.props, x4 = t3.type;
    if ("svg" == x4 ? o3 = "http://www.w3.org/2000/svg" : "math" == x4 ? o3 = "http://www.w3.org/1998/Math/MathML" : o3 || (o3 = "http://www.w3.org/1999/xhtml"), null != e3) {
      for (s3 = 0; s3 < e3.length; s3++) if ((y3 = e3[s3]) && "setAttribute" in y3 == !!x4 && (x4 ? y3.localName == x4 : 3 == y3.nodeType)) {
        u3 = y3, e3[s3] = null;
        break;
      }
    }
    if (null == u3) {
      if (null == x4) return document.createTextNode(k4);
      u3 = document.createElementNS(o3, x4, k4.is && k4), c3 && (l.__m && l.__m(t3, e3), c3 = false), e3 = null;
    }
    if (null == x4) m3 === k4 || c3 && u3.data == k4 || (u3.data = k4);
    else {
      if (e3 = "textarea" == x4 && null != k4.defaultValue ? null : e3 && n.call(u3.childNodes), !c3 && null != e3) for (m3 = {}, s3 = 0; s3 < u3.attributes.length; s3++) m3[(y3 = u3.attributes[s3]).name] = y3.value;
      for (s3 in m3) y3 = m3[s3], "dangerouslySetInnerHTML" == s3 ? p3 = y3 : "children" == s3 || s3 in k4 || "value" == s3 && "defaultValue" in k4 || "checked" == s3 && "defaultChecked" in k4 || N(u3, s3, null, y3, o3);
      for (s3 in k4) y3 = k4[s3], "children" == s3 ? v3 = y3 : "dangerouslySetInnerHTML" == s3 ? h5 = y3 : "value" == s3 ? w4 = y3 : "checked" == s3 ? _3 = y3 : c3 && "function" != typeof y3 || m3[s3] === y3 || N(u3, s3, y3, m3[s3], o3);
      if (h5) c3 || p3 && (h5.__html == p3.__html || h5.__html == u3.innerHTML) || (u3.innerHTML = h5.__html), t3.__k = [];
      else if (p3 && (u3.innerHTML = ""), L("template" == t3.type ? u3.content : u3, g(v3) ? v3 : [v3], t3, i3, r3, "foreignObject" == x4 ? "http://www.w3.org/1999/xhtml" : o3, e3, f3, e3 ? e3[0] : i3.__k && $(i3, 0), c3, a3), null != e3) for (s3 = e3.length; s3--; ) b(e3[s3]);
      c3 && "textarea" != x4 || (s3 = "value", "progress" == x4 && null == w4 ? u3.removeAttribute("value") : null != w4 && (w4 !== u3[s3] || "progress" == x4 && !w4 || "option" == x4 && w4 != m3[s3]) && N(u3, s3, w4, m3[s3], o3), s3 = "checked", null != _3 && _3 != u3[s3] && N(u3, s3, _3, m3[s3], o3));
    }
    return u3;
  }
  function J(n2, u3, t3) {
    try {
      if ("function" == typeof n2) {
        var i3 = "function" == typeof n2.__u;
        i3 && n2.__u(), i3 && null == u3 || (n2.__u = n2(u3));
      } else n2.current = u3;
    } catch (n3) {
      l.__e(n3, t3);
    }
  }
  function K(n2, u3, t3) {
    var i3, r3;
    if (l.unmount && l.unmount(n2), (i3 = n2.ref) && (i3.current && i3.current != n2.__e || J(i3, null, u3)), null != (i3 = n2.__c)) {
      if (i3.componentWillUnmount) try {
        i3.componentWillUnmount();
      } catch (n3) {
        l.__e(n3, u3);
      }
      i3.base = i3.__P = i3.__n = null;
    }
    if (i3 = n2.__k) for (r3 = 0; r3 < i3.length; r3++) i3[r3] && K(i3[r3], u3, t3 || "function" != typeof n2.type);
    t3 || b(n2.__e), n2.__c = n2.__ = n2.__e = void 0;
  }
  function Q(n2, l3, u3) {
    return this.constructor(n2, u3);
  }
  function R(u3, t3, i3) {
    var r3, o3, e3, f3;
    t3 == document && (t3 = document.documentElement), l.__ && l.__(u3, t3), o3 = (r3 = "function" == typeof i3) ? null : i3 && i3.__k || t3.__k, e3 = [], f3 = [], q(t3, u3 = (!r3 && i3 || t3).__k = k(S, null, [u3]), o3 || d, d, t3.namespaceURI, !r3 && i3 ? [i3] : o3 ? null : t3.firstChild ? n.call(t3.childNodes) : null, e3, !r3 && i3 ? i3 : o3 ? o3.__e : t3.firstChild, r3, f3), D(e3, u3, f3), u3.props.children = null;
  }
  function U(n2, l3) {
    R(n2, l3, U);
  }
  function W(l3, u3, t3) {
    var i3, r3, o3, e3, f3 = m({}, l3.props);
    for (o3 in l3.type && l3.type.defaultProps && (e3 = l3.type.defaultProps), u3) "key" == o3 ? i3 = u3[o3] : "ref" == o3 ? r3 = u3[o3] : f3[o3] = void 0 === u3[o3] && null != e3 ? e3[o3] : u3[o3];
    return arguments.length > 2 && (f3.children = arguments.length > 3 ? n.call(arguments, 2) : t3), x(l3.type, f3, i3 || l3.key, r3 || l3.ref, null);
  }
  function X(n2) {
    function l3(n3) {
      var u3, t3;
      return this.getChildContext || (u3 = /* @__PURE__ */ new Set(), (t3 = {})[l3.__c] = this, this.getChildContext = function() {
        return t3;
      }, this.componentWillUnmount = function() {
        u3 = null;
      }, this.shouldComponentUpdate = function(n4) {
        this.props.value != n4.value && u3.forEach(function(n5) {
          n5.__e = true, A(n5);
        });
      }, this.sub = function(n4) {
        u3.add(n4);
        var l4 = n4.componentWillUnmount;
        n4.componentWillUnmount = function() {
          u3 && u3.delete(n4), l4 && l4.call(n4);
        };
      }), n3.children;
    }
    return l3.__c = "__cC" + y++, l3.__ = n2, l3.Provider = l3.__l = (l3.Consumer = function(n3, l4) {
      return n3.children(l4);
    }).contextType = l3, l3;
  }
  n = w.slice, l = { __e: function(n2, l3, u3, t3) {
    for (var i3, r3, o3; l3 = l3.__; ) if ((i3 = l3.__c) && !i3.__) try {
      if ((r3 = i3.constructor) && null != r3.getDerivedStateFromError && (i3.setState(r3.getDerivedStateFromError(n2)), o3 = i3.__d), null != i3.componentDidCatch && (i3.componentDidCatch(n2, t3 || {}), o3 = i3.__d), o3) return i3.__E = i3;
    } catch (l4) {
      n2 = l4;
    }
    throw n2;
  } }, u = 0, t = function(n2) {
    return null != n2 && void 0 === n2.constructor;
  }, C.prototype.setState = function(n2, l3) {
    var u3;
    u3 = null != this.__s && this.__s != this.state ? this.__s : this.__s = m({}, this.state), "function" == typeof n2 && (n2 = n2(m({}, u3), this.props)), n2 && m(u3, n2), null != n2 && this.__v && (l3 && this._sb.push(l3), A(this));
  }, C.prototype.forceUpdate = function(n2) {
    this.__v && (this.__e = true, n2 && this.__h.push(n2), A(this));
  }, C.prototype.render = S, i = [], o = "function" == typeof Promise ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, e = function(n2, l3) {
    return n2.__v.__b - l3.__v.__b;
  }, H.__r = 0, f = Math.random().toString(8), c = "__d" + f, a = "__a" + f, s = /(PointerCapture)$|Capture$/i, h2 = 0, p = V(false), v = V(true), y = 0;

  // .build-deps/UserscriptPP/node_modules/preact/hooks/dist/hooks.module.js
  var t2;
  var r2;
  var u2;
  var i2;
  var o2 = 0;
  var f2 = [];
  var c2 = l;
  var e2 = c2.__b;
  var a2 = c2.__r;
  var v2 = c2.diffed;
  var l2 = c2.__c;
  var m2 = c2.unmount;
  var p2 = c2.__;
  function s2(n2, t3) {
    c2.__h && c2.__h(r2, n2, o2 || t3), o2 = 0;
    var u3 = r2.__H || (r2.__H = { __: [], __h: [] });
    return n2 >= u3.__.length && u3.__.push({}), u3.__[n2];
  }
  function d2(n2) {
    return o2 = 1, y2(D2, n2);
  }
  function y2(n2, u3, i3) {
    var o3 = s2(t2++, 2);
    if (o3.t = n2, !o3.__c && (o3.__ = [i3 ? i3(u3) : D2(void 0, u3), function(n3) {
      var t3 = o3.__N ? o3.__N[0] : o3.__[0], r3 = o3.t(t3, n3);
      t3 !== r3 && (o3.__N = [r3, o3.__[1]], o3.__c.setState({}));
    }], o3.__c = r2, !r2.__f)) {
      var f3 = function(n3, t3, r3) {
        if (!o3.__c.__H) return true;
        var u4 = false, i4 = o3.__c.props !== n3;
        if (o3.__c.__H.__.some(function(n4) {
          if (n4.__N) {
            u4 = true;
            var t4 = n4.__[0];
            n4.__ = n4.__N, n4.__N = void 0, t4 !== n4.__[0] && (i4 = true);
          }
        }), c3) {
          var f4 = c3.call(this, n3, t3, r3);
          return u4 ? f4 || i4 : f4;
        }
        return !u4 || i4;
      };
      r2.__f = true;
      var c3 = r2.shouldComponentUpdate, e3 = r2.componentWillUpdate;
      r2.componentWillUpdate = function(n3, t3, r3) {
        if (this.__e) {
          var u4 = c3;
          c3 = void 0, f3(n3, t3, r3), c3 = u4;
        }
        e3 && e3.call(this, n3, t3, r3);
      }, r2.shouldComponentUpdate = f3;
    }
    return o3.__N || o3.__;
  }
  function h3(n2, u3) {
    var i3 = s2(t2++, 3);
    !c2.__s && C2(i3.__H, u3) && (i3.__ = n2, i3.u = u3, r2.__H.__h.push(i3));
  }
  function _2(n2, u3) {
    var i3 = s2(t2++, 4);
    !c2.__s && C2(i3.__H, u3) && (i3.__ = n2, i3.u = u3, r2.__h.push(i3));
  }
  function A2(n2) {
    return o2 = 5, T2(function() {
      return { current: n2 };
    }, []);
  }
  function F2(n2, t3, r3) {
    o2 = 6, _2(function() {
      if ("function" == typeof n2) {
        var r4 = n2(t3());
        return function() {
          n2(null), r4 && "function" == typeof r4 && r4();
        };
      }
      if (n2) return n2.current = t3(), function() {
        return n2.current = null;
      };
    }, null == r3 ? r3 : r3.concat(n2));
  }
  function T2(n2, r3) {
    var u3 = s2(t2++, 7);
    return C2(u3.__H, r3) && (u3.__ = n2(), u3.__H = r3, u3.__h = n2), u3.__;
  }
  function q2(n2, t3) {
    return o2 = 8, T2(function() {
      return n2;
    }, t3);
  }
  function x2(n2) {
    var u3 = r2.context[n2.__c], i3 = s2(t2++, 9);
    return i3.c = n2, u3 ? (null == i3.__ && (i3.__ = true, u3.sub(r2)), u3.props.value) : n2.__;
  }
  function P2(n2, t3) {
    c2.useDebugValue && c2.useDebugValue(t3 ? t3(n2) : n2);
  }
  function b2(n2) {
    var u3 = s2(t2++, 10), i3 = d2();
    return u3.__ = n2, r2.componentDidCatch || (r2.componentDidCatch = function(n3, t3) {
      u3.__ && u3.__(n3, t3), i3[1](n3);
    }), [i3[0], function() {
      i3[1](void 0);
    }];
  }
  function g2() {
    var n2 = s2(t2++, 11);
    if (!n2.__) {
      for (var u3 = r2.__v; null !== u3 && !u3.__m && null !== u3.__; ) u3 = u3.__;
      var i3 = u3.__m || (u3.__m = [0, 0]);
      n2.__ = "P" + i3[0] + "-" + i3[1]++;
    }
    return n2.__;
  }
  function j2() {
    for (var n2; n2 = f2.shift(); ) {
      var t3 = n2.__H;
      if (n2.__P && t3) try {
        t3.__h.some(z2), t3.__h.some(B2), t3.__h = [];
      } catch (r3) {
        t3.__h = [], c2.__e(r3, n2.__v);
      }
    }
  }
  c2.__b = function(n2) {
    r2 = null, e2 && e2(n2);
  }, c2.__ = function(n2, t3) {
    n2 && t3.__k && t3.__k.__m && (n2.__m = t3.__k.__m), p2 && p2(n2, t3);
  }, c2.__r = function(n2) {
    a2 && a2(n2), t2 = 0;
    var i3 = (r2 = n2.__c).__H;
    i3 && (u2 === r2 ? (i3.__h = [], r2.__h = [], i3.__.some(function(n3) {
      n3.__N && (n3.__ = n3.__N), n3.u = n3.__N = void 0;
    })) : (i3.__h.some(z2), i3.__h.some(B2), i3.__h = [], t2 = 0)), u2 = r2;
  }, c2.diffed = function(n2) {
    v2 && v2(n2);
    var t3 = n2.__c;
    t3 && t3.__H && (t3.__H.__h.length && (1 !== f2.push(t3) && i2 === c2.requestAnimationFrame || ((i2 = c2.requestAnimationFrame) || w2)(j2)), t3.__H.__.some(function(n3) {
      n3.u && (n3.__H = n3.u, n3.u = void 0);
    })), u2 = r2 = null;
  }, c2.__c = function(n2, t3) {
    t3.some(function(n3) {
      try {
        n3.__h.some(z2), n3.__h = n3.__h.filter(function(n4) {
          return !n4.__ || B2(n4);
        });
      } catch (r3) {
        t3.some(function(n4) {
          n4.__h && (n4.__h = []);
        }), t3 = [], c2.__e(r3, n3.__v);
      }
    }), l2 && l2(n2, t3);
  }, c2.unmount = function(n2) {
    m2 && m2(n2);
    var t3, r3 = n2.__c;
    r3 && r3.__H && (r3.__H.__.some(function(n3) {
      try {
        z2(n3);
      } catch (n4) {
        t3 = n4;
      }
    }), r3.__H = void 0, t3 && c2.__e(t3, r3.__v));
  };
  var k2 = "function" == typeof requestAnimationFrame;
  function w2(n2) {
    var t3, r3 = function() {
      clearTimeout(u3), k2 && cancelAnimationFrame(t3), setTimeout(n2);
    }, u3 = setTimeout(r3, 35);
    k2 && (t3 = requestAnimationFrame(r3));
  }
  function z2(n2) {
    var t3 = r2, u3 = n2.__c;
    "function" == typeof u3 && (n2.__c = void 0, u3()), r2 = t3;
  }
  function B2(n2) {
    var t3 = r2;
    n2.__c = n2.__(), r2 = t3;
  }
  function C2(n2, t3) {
    return !n2 || n2.length !== t3.length || t3.some(function(t4, r3) {
      return t4 !== n2[r3];
    });
  }
  function D2(n2, t3) {
    return "function" == typeof t3 ? t3(n2) : t3;
  }

  // .build-deps/UserscriptPP/node_modules/preact/compat/dist/compat.module.js
  function g3(n2, t3) {
    for (var e3 in t3) n2[e3] = t3[e3];
    return n2;
  }
  function E2(n2, t3) {
    for (var e3 in n2) if ("__source" !== e3 && !(e3 in t3)) return true;
    for (var r3 in t3) if ("__source" !== r3 && n2[r3] !== t3[r3]) return true;
    return false;
  }
  function C3(n2, t3) {
    var e3 = t3(), r3 = d2({ t: { __: e3, u: t3 } }), u3 = r3[0].t, o3 = r3[1];
    return _2(function() {
      u3.__ = e3, u3.u = t3, R2(u3) && o3({ t: u3 });
    }, [n2, e3, t3]), h3(function() {
      return R2(u3) && o3({ t: u3 }), n2(function() {
        R2(u3) && o3({ t: u3 });
      });
    }, [n2]), e3;
  }
  function R2(n2) {
    try {
      return !((t3 = n2.__) === (e3 = n2.u()) && (0 !== t3 || 1 / t3 == 1 / e3) || t3 != t3 && e3 != e3);
    } catch (n3) {
      return true;
    }
    var t3, e3;
  }
  function x3(n2) {
    n2();
  }
  function w3(n2) {
    return n2;
  }
  function k3() {
    return [false, x3];
  }
  var I2 = _2;
  function M2(n2, t3) {
    this.props = n2, this.context = t3;
  }
  function N2(n2, e3) {
    function r3(n3) {
      var t3 = this.props.ref;
      return t3 != n3.ref && t3 && ("function" == typeof t3 ? t3(null) : t3.current = null), e3 ? !e3(this.props, n3) || t3 != n3.ref : E2(this.props, n3);
    }
    function u3(e4) {
      return this.shouldComponentUpdate = r3, k(n2, e4);
    }
    return u3.displayName = "Memo(" + (n2.displayName || n2.name) + ")", u3.__f = u3.prototype.isReactComponent = true, u3.type = n2, u3;
  }
  (M2.prototype = new C()).isPureReactComponent = true, M2.prototype.shouldComponentUpdate = function(n2, t3) {
    return E2(this.props, n2) || E2(this.state, t3);
  };
  var T3 = l.__b;
  l.__b = function(n2) {
    n2.type && n2.type.__f && n2.ref && (n2.props.ref = n2.ref, n2.ref = null), T3 && T3(n2);
  };
  var A3 = "undefined" != typeof Symbol && Symbol.for && Symbol.for("react.forward_ref") || 3911;
  function D3(n2) {
    function t3(t4) {
      var e3 = g3({}, t4);
      return delete e3.ref, n2(e3, t4.ref || null);
    }
    return t3.$$typeof = A3, t3.render = n2, t3.prototype.isReactComponent = t3.__f = true, t3.displayName = "ForwardRef(" + (n2.displayName || n2.name) + ")", t3;
  }
  var F3 = function(n2, t3) {
    return null == n2 ? null : F(F(n2).map(t3));
  };
  var L2 = { map: F3, forEach: F3, count: function(n2) {
    return n2 ? F(n2).length : 0;
  }, only: function(n2) {
    var t3 = F(n2);
    if (1 !== t3.length) throw "Children.only";
    return t3[0];
  }, toArray: F };
  var O2 = l.__e;
  l.__e = function(n2, t3, e3, r3) {
    if (n2.then) {
      for (var u3, o3 = t3; o3 = o3.__; ) if ((u3 = o3.__c) && u3.__c) return null == t3.__e && (t3.__e = e3.__e, t3.__k = e3.__k || []), u3.__c(n2, t3);
    }
    O2(n2, t3, e3, r3);
  };
  var U2 = l.unmount;
  function V2(n2, t3, e3) {
    return n2 && (n2.__c && n2.__c.__H && (n2.__c.__H.__.forEach(function(n3) {
      "function" == typeof n3.__c && n3.__c();
    }), n2.__c.__H = null), null != (n2 = g3({}, n2)).__c && (n2.__c.__P === e3 && (n2.__c.__P = t3), n2.__c.__e = true, n2.__c = null), n2.__k = n2.__k && n2.__k.map(function(n3) {
      return V2(n3, t3, e3);
    })), n2;
  }
  function W2(n2, t3, e3) {
    return n2 && e3 && (n2.__v = null, n2.__k = n2.__k && n2.__k.map(function(n3) {
      return W2(n3, t3, e3);
    }), n2.__c && n2.__c.__P === t3 && (n2.__e && e3.appendChild(n2.__e), n2.__c.__e = true, n2.__c.__P = e3)), n2;
  }
  function P3() {
    this.__u = 0, this.o = null, this.__b = null;
  }
  function j3(n2) {
    var t3 = n2.__ && n2.__.__c;
    return t3 && t3.__a && t3.__a(n2);
  }
  function z3(n2) {
    var e3, r3, u3, o3 = null;
    function i3(i4) {
      if (e3 || (e3 = n2()).then(function(n3) {
        n3 && (o3 = n3.default || n3), u3 = true;
      }, function(n3) {
        r3 = n3, u3 = true;
      }), r3) throw r3;
      if (!u3) throw e3;
      return o3 ? k(o3, i4) : null;
    }
    return i3.displayName = "Lazy", i3.__f = true, i3;
  }
  function B3() {
    this.i = null, this.l = null;
  }
  l.unmount = function(n2) {
    var t3 = n2.__c;
    t3 && (t3.__z = true), t3 && t3.__R && t3.__R(), t3 && 32 & n2.__u && (n2.type = null), U2 && U2(n2);
  }, (P3.prototype = new C()).__c = function(n2, t3) {
    var e3 = t3.__c, r3 = this;
    null == r3.o && (r3.o = []), r3.o.push(e3);
    var u3 = j3(r3.__v), o3 = false, i3 = function() {
      o3 || r3.__z || (o3 = true, e3.__R = null, u3 ? u3(f3) : f3());
    };
    e3.__R = i3;
    var l3 = e3.__P;
    e3.__P = null;
    var f3 = function() {
      if (!--r3.__u) {
        if (r3.state.__a) {
          var n3 = r3.state.__a;
          r3.__v.__k[0] = W2(n3, n3.__c.__P, n3.__c.__O);
        }
        var t4;
        for (r3.setState({ __a: r3.__b = null }); t4 = r3.o.pop(); ) t4.__P = l3, t4.forceUpdate();
      }
    };
    r3.__u++ || 32 & t3.__u || r3.setState({ __a: r3.__b = r3.__v.__k[0] }), n2.then(i3, i3);
  }, P3.prototype.componentWillUnmount = function() {
    this.o = [];
  }, P3.prototype.render = function(n2, e3) {
    if (this.__b) {
      if (this.__v.__k) {
        var r3 = document.createElement("div"), o3 = this.__v.__k[0].__c;
        this.__v.__k[0] = V2(this.__b, r3, o3.__O = o3.__P);
      }
      this.__b = null;
    }
    var i3 = e3.__a && k(S, null, n2.fallback);
    return i3 && (i3.__u &= -33), [k(S, null, e3.__a ? null : n2.children), i3];
  };
  var H2 = function(n2, t3, e3) {
    if (++e3[1] === e3[0] && n2.l.delete(t3), n2.props.revealOrder && ("t" !== n2.props.revealOrder[0] || !n2.l.size)) for (e3 = n2.i; e3; ) {
      for (; e3.length > 3; ) e3.pop()();
      if (e3[1] < e3[0]) break;
      n2.i = e3 = e3[2];
    }
  };
  function Z(n2) {
    return this.getChildContext = function() {
      return n2.context;
    }, n2.children;
  }
  function Y(n2) {
    var e3 = this, r3 = n2.h;
    if (e3.componentWillUnmount = function() {
      R(null, e3.v), e3.v = null, e3.h = null;
    }, e3.h && e3.h !== r3 && e3.componentWillUnmount(), !e3.v) {
      for (var u3 = e3.__v; null !== u3 && !u3.__m && null !== u3.__; ) u3 = u3.__;
      e3.h = r3, e3.v = { nodeType: 1, parentNode: r3, childNodes: [], __k: { __m: u3.__m }, contains: function() {
        return true;
      }, namespaceURI: r3.namespaceURI, insertBefore: function(n3, t3) {
        this.childNodes.push(n3), e3.h.insertBefore(n3, t3);
      }, removeChild: function(n3) {
        this.childNodes.splice(this.childNodes.indexOf(n3) >>> 1, 1), e3.h.removeChild(n3);
      } };
    }
    R(k(Z, { context: e3.context }, n2.__v), e3.v);
  }
  function $2(n2, e3) {
    var r3 = k(Y, { __v: n2, h: e3 });
    return r3.containerInfo = e3, r3;
  }
  (B3.prototype = new C()).__a = function(n2) {
    var t3 = this, e3 = j3(t3.__v), r3 = t3.l.get(n2);
    return r3[0]++, function(u3) {
      var o3 = function() {
        t3.props.revealOrder ? (r3.push(u3), H2(t3, n2, r3)) : u3();
      };
      e3 ? e3(o3) : o3();
    };
  }, B3.prototype.render = function(n2) {
    this.i = null, this.l = /* @__PURE__ */ new Map();
    var t3 = F(n2.children);
    n2.revealOrder && "b" === n2.revealOrder[0] && t3.reverse();
    for (var e3 = t3.length; e3--; ) this.l.set(t3[e3], this.i = [1, 0, this.i]);
    return n2.children;
  }, B3.prototype.componentDidUpdate = B3.prototype.componentDidMount = function() {
    var n2 = this;
    this.l.forEach(function(t3, e3) {
      H2(n2, e3, t3);
    });
  };
  var q3 = "undefined" != typeof Symbol && Symbol.for && Symbol.for("react.element") || 60103;
  var G2 = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/;
  var J2 = /^on(Ani|Tra|Tou|BeforeInp|Compo)/;
  var K2 = /[A-Z0-9]/g;
  var Q2 = "undefined" != typeof document;
  var X2 = function(n2) {
    return ("undefined" != typeof Symbol && "symbol" == typeof Symbol() ? /fil|che|rad/ : /fil|che|ra/).test(n2);
  };
  function nn(n2, t3, e3) {
    return null == t3.__k && (t3.textContent = ""), R(n2, t3), "function" == typeof e3 && e3(), n2 ? n2.__c : null;
  }
  function tn(n2, t3, e3) {
    return U(n2, t3), "function" == typeof e3 && e3(), n2 ? n2.__c : null;
  }
  C.prototype.isReactComponent = true, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(t3) {
    Object.defineProperty(C.prototype, t3, { configurable: true, get: function() {
      return this["UNSAFE_" + t3];
    }, set: function(n2) {
      Object.defineProperty(this, t3, { configurable: true, writable: true, value: n2 });
    } });
  });
  var en = l.event;
  l.event = function(n2) {
    return en && (n2 = en(n2)), n2.persist = function() {
    }, n2.isPropagationStopped = function() {
      return this.cancelBubble;
    }, n2.isDefaultPrevented = function() {
      return this.defaultPrevented;
    }, n2.nativeEvent = n2;
  };
  var rn;
  var un = { configurable: true, get: function() {
    return this.class;
  } };
  var on = l.vnode;
  l.vnode = function(n2) {
    "string" == typeof n2.type && (function(n3) {
      var t3 = n3.props, e3 = n3.type, u3 = {}, o3 = -1 == e3.indexOf("-");
      for (var i3 in t3) {
        var l3 = t3[i3];
        if (!("value" === i3 && "defaultValue" in t3 && null == l3 || Q2 && "children" === i3 && "noscript" === e3 || "class" === i3 || "className" === i3)) {
          var f3 = i3.toLowerCase();
          "defaultValue" === i3 && "value" in t3 && null == t3.value ? i3 = "value" : "download" === i3 && true === l3 ? l3 = "" : "translate" === f3 && "no" === l3 ? l3 = false : "o" === f3[0] && "n" === f3[1] ? "ondoubleclick" === f3 ? i3 = "ondblclick" : "onchange" !== f3 || "input" !== e3 && "textarea" !== e3 || X2(t3.type) ? "onfocus" === f3 ? i3 = "onfocusin" : "onblur" === f3 ? i3 = "onfocusout" : J2.test(i3) && (i3 = f3) : f3 = i3 = "oninput" : o3 && G2.test(i3) ? i3 = i3.replace(K2, "-$&").toLowerCase() : null === l3 && (l3 = void 0), "oninput" === f3 && u3[i3 = f3] && (i3 = "oninputCapture"), u3[i3] = l3;
        }
      }
      "select" == e3 && (u3.multiple && Array.isArray(u3.value) && (u3.value = F(t3.children).forEach(function(n4) {
        n4.props.selected = -1 != u3.value.indexOf(n4.props.value);
      })), null != u3.defaultValue && (u3.value = F(t3.children).forEach(function(n4) {
        n4.props.selected = u3.multiple ? -1 != u3.defaultValue.indexOf(n4.props.value) : u3.defaultValue == n4.props.value;
      }))), t3.class && !t3.className ? (u3.class = t3.class, Object.defineProperty(u3, "className", un)) : t3.className && (u3.class = u3.className = t3.className), n3.props = u3;
    })(n2), n2.$$typeof = q3, on && on(n2);
  };
  var ln = l.__r;
  l.__r = function(n2) {
    ln && ln(n2), rn = n2.__c;
  };
  var fn = l.diffed;
  l.diffed = function(n2) {
    fn && fn(n2);
    var t3 = n2.props, e3 = n2.__e;
    null != e3 && "textarea" === n2.type && "value" in t3 && t3.value !== e3.value && (e3.value = null == t3.value ? "" : t3.value), rn = null;
  };
  var an = { ReactCurrentDispatcher: { current: { readContext: function(n2) {
    return rn.__n[n2.__c].props.value;
  }, useCallback: q2, useContext: x2, useDebugValue: P2, useDeferredValue: w3, useEffect: h3, useId: g2, useImperativeHandle: F2, useInsertionEffect: I2, useLayoutEffect: _2, useMemo: T2, useReducer: y2, useRef: A2, useState: d2, useSyncExternalStore: C3, useTransition: k3 } } };
  var cn = "18.3.1";
  function sn(n2) {
    return k.bind(null, n2);
  }
  function hn(n2) {
    return !!n2 && n2.$$typeof === q3;
  }
  function vn(n2) {
    return hn(n2) && n2.type === S;
  }
  function dn(n2) {
    return !!n2 && "string" == typeof n2.displayName && 0 == n2.displayName.indexOf("Memo(");
  }
  function mn(n2) {
    return hn(n2) ? W.apply(null, arguments) : n2;
  }
  function pn(n2) {
    return !!n2.__k && (R(null, n2), true);
  }
  function yn(n2) {
    return n2 && (n2.base || 1 === n2.nodeType && n2) || null;
  }
  var _n = function(n2, t3) {
    return n2(t3);
  };
  var bn = function(n2, t3) {
    var r3, u3 = l.debounceRendering;
    l.debounceRendering = function(n3) {
      r3 = n3;
    };
    try {
      var o3 = n2(t3);
      return r3 && r3(), o3;
    } finally {
      l.debounceRendering = u3;
    }
  };
  var Sn = hn;
  var gn = { useState: d2, useId: g2, useReducer: y2, useEffect: h3, useLayoutEffect: _2, useInsertionEffect: I2, useTransition: k3, useDeferredValue: w3, useSyncExternalStore: C3, startTransition: x3, useRef: A2, useImperativeHandle: F2, useMemo: T2, useCallback: q2, useContext: x2, useDebugValue: P2, version: "18.3.1", Children: L2, render: nn, hydrate: tn, unmountComponentAtNode: pn, createPortal: $2, createElement: k, createContext: X, createFactory: sn, cloneElement: mn, createRef: M, Fragment: S, isValidElement: hn, isElement: Sn, isFragment: vn, isMemo: dn, findDOMNode: yn, Component: C, PureComponent: M2, memo: N2, forwardRef: D3, flushSync: bn, unstable_batchedUpdates: _n, StrictMode: S, Suspense: P3, SuspenseList: B3, lazy: z3, __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: an };

  // .build-deps/UserscriptPP/core/gm-object.js
  var GM_OBJECT = typeof GM !== "undefined" && GM && typeof GM === "object" ? GM : null;

  // .build-deps/UserscriptPP/core/env.js
  var W3 = typeof unsafeWindow !== "undefined" && unsafeWindow ? unsafeWindow : window;
  var GM2 = {
    get: typeof GM_getValue === "function" ? GM_getValue : null,
    set: typeof GM_setValue === "function" ? GM_setValue : null,
    del: typeof GM_deleteValue === "function" ? GM_deleteValue : null,
    xhr: typeof GM_xmlhttpRequest === "function" ? GM_xmlhttpRequest : null,
    addListener: typeof GM_addValueChangeListener === "function" ? GM_addValueChangeListener : null,
    removeListener: typeof GM_removeValueChangeListener === "function" ? GM_removeValueChangeListener : null,
    menu: typeof GM_registerMenuCommand === "function" ? GM_registerMenuCommand : null,
    unmenu: typeof GM_unregisterMenuCommand === "function" ? GM_unregisterMenuCommand : null,
    clipboard: typeof GM_setClipboard === "function" ? GM_setClipboard : g4("setClipboard"),
    // AdGuard 只有 GM.notification
    notification: typeof GM_notification === "function" ? GM_notification : g4("notification"),
    info: typeof GM_info !== "undefined" ? GM_info : GM_OBJECT?.info ?? null
  };
  function g4(name) {
    const f3 = GM_OBJECT && GM_OBJECT[name];
    return typeof f3 === "function" ? (...a3) => f3.apply(GM_OBJECT, a3) : null;
  }
  var MANAGER = (() => {
    const n2 = String(GM2.info?.scriptHandler || "").toLowerCase();
    if (!n2) return "unknown";
    for (const k4 of ["tampermonkey", "violentmonkey", "scriptcat", "adguard"]) if (n2.includes(k4)) return k4;
    return n2;
  })();
  var missingCapabilities = () => [
    ["storage", GM2.get && GM2.set],
    ["menu", GM2.menu],
    ["crossTabSync", GM2.addListener],
    ["xhr", GM2.xhr],
    ["notification", GM2.notification],
    ["clipboard", GM2.clipboard],
    ["unsafeWindow", typeof unsafeWindow !== "undefined"]
  ].filter(([, ok]) => !ok).map(([k4]) => k4);
  var FRAMEWORK_VERSION = true ? "0.1.0" : "0.0.0";
  var VERSION = true ? "2.1.10" : "0.0.0";
  var IS_DEV = true ? false : false;
  var BUILD_TYPE = IS_DEV ? "development" : "production";
  var isChromium = () => !!W3.chrome;
  var SCRIPT = typeof define_USPP_SCRIPT_default !== "undefined" ? define_USPP_SCRIPT_default : { id: "dev", name: "Userscript++ script", global: null };
  var SCRIPT_ID = SCRIPT.id;
  var SCRIPT_NAME = SCRIPT.name;
  var GLOBAL_NAME = SCRIPT.global || null;
  var SUPPORT_URL = SCRIPT.supportURL || null;
  var INSTANCE_KEY = Symbol.for(`uspp:${SCRIPT_ID}`);
  var INSTANCE_EXPR = `window[Symbol.for(${JSON.stringify(`uspp:${SCRIPT_ID}`)})]`;
  var API_VERSION = 1;

  // .build-deps/UserscriptPP/core/lib/diag.js
  var DIAG_KEY = `UserscriptPP:${SCRIPT_ID}:diag`;
  var cfg = {};
  if (false) {
    try {
      cfg = JSON.parse(W3.localStorage.getItem(DIAG_KEY) || "{}") || {};
    } catch {
      cfg = {};
    }
  }
  var diag = Object.freeze({ ...cfg, disablePlugins: Array.isArray(cfg.disablePlugins) ? cfg.disablePlugins.slice() : [] });
  var diagOn = Object.keys(cfg).length > 0;
  var events = [];
  var counters = /* @__PURE__ */ Object.create(null);
  var now = () => Math.round(typeof performance !== "undefined" ? performance.now() : Date.now());
  function trace(kind, data) {
    if (!diag.log) return;
    if (events.length < 2e4) events.push(data === void 0 ? [now(), kind] : [now(), kind, data]);
  }
  function count(kind) {
    if (!diag.log) return;
    counters[kind] = (counters[kind] || 0) + 1;
  }
  if (diag.log) {
    try {
      new PerformanceObserver((list2) => {
        for (const e3 of list2.getEntries()) if (e3.initiatorType === "script" || /\.js(\?|$)/.test(e3.name)) {
          let name = e3.name;
          try {
            name = new URL(e3.name).pathname;
          } catch {
          }
          trace("page.script", { name, start: Math.round(e3.startTime) });
        }
      }).observe({ type: "resource", buffered: true });
    } catch {
    }
  }

  // .build-deps/UserscriptPP/core/lib/logger.js
  var COLORS = { log: "#a78bfa", info: "#38bdf8", warn: "#f59e0b", error: "#ef4444", debug: "#9ca3af" };
  var debugOn = false;
  function setDebugLogs(on2) {
    debugOn = !!on2;
  }
  var recent = [];
  var recentLogs = () => recent.slice();
  var brief = (a3) => {
    try {
      return a3 instanceof Error ? `${a3.name}: ${a3.message}` : typeof a3 === "string" ? a3 : JSON.stringify(a3)?.slice(0, 300) ?? String(a3);
    } catch {
      return String(a3);
    }
  };
  var Logger = class {
    constructor(name, color = "#a78bfa") {
      this.name = name;
      this.color = color;
    }
    _out(level, args) {
      if (level === "debug" && !debugOn) return;
      if (level === "warn" || level === "error") {
        recent.push({ at: (/* @__PURE__ */ new Date()).toISOString(), level, source: this.name, text: args.map(brief).join(" ").slice(0, 500) });
        if (recent.length > 20) recent.shift();
      }
      const fn2 = console[level] || console.log;
      fn2.call(
        console,
        `%c ${SCRIPT_NAME} %c %c ${this.name} `,
        `background:${COLORS[level]};color:#000;border-radius:4px 0 0 4px;font-weight:bold`,
        "",
        `background:${this.color};color:#000;border-radius:0 4px 4px 0`,
        ...args
      );
    }
    log(...a3) {
      this._out("log", a3);
    }
    info(...a3) {
      this._out("info", a3);
    }
    warn(...a3) {
      this._out("warn", a3);
    }
    error(...a3) {
      this._out("error", a3);
    }
    debug(...a3) {
      this._out("debug", a3);
    }
  };

  // .build-deps/UserscriptPP/core/lib/match.js
  var reCache = /* @__PURE__ */ new Map();
  var globToRe = (s3, any) => s3.split("*").map((x4) => x4.replace(/[.+?^${}()|[\]\\]/g, "\\$&")).join(any);
  function compile(pattern) {
    const p3 = String(pattern || "").trim();
    if (!p3) return null;
    if (p3 === "*" || p3 === "<all_urls>" || p3 === "*://*/*") return /^/;
    const m3 = /^(\*|https?|file):\/\/([^/]*)(\/.*)?$/.exec(p3);
    if (!m3) {
      const h5 = p3.replace(/^\*\./, "");
      return new RegExp(`^https?://([^/]*\\.)?${globToRe(h5, "[^/]*")}(?::\\d+)?(/|$)`, "i");
    }
    const [, scheme, hostPat, path = "/*"] = m3;
    const sch = scheme === "*" ? "https?" : scheme;
    let hostRe;
    if (hostPat === "*") hostRe = "[^/]*";
    else if (hostPat.startsWith("*.")) hostRe = `([^/]*\\.)?${globToRe(hostPat.slice(2), "[^/]*")}`;
    else hostRe = globToRe(hostPat, "[^/]*");
    return new RegExp(`^${sch}://${hostRe}(?::\\d+)?${globToRe(path, ".*")}$`, "i");
  }
  function matchPattern(pattern, url = location.href) {
    let re = reCache.get(pattern);
    if (re === void 0) {
      re = compile(pattern);
      reCache.set(pattern, re);
    }
    return !!re && re.test(url);
  }
  function matchesUrl(patterns, url = location.href) {
    const list2 = Array.isArray(patterns) ? patterns : typeof patterns === "string" ? [patterns] : [];
    return list2.some((p3) => matchPattern(p3, url));
  }
  function specificity(pattern) {
    const p3 = String(pattern || "");
    if (p3 === "*" || p3 === "<all_urls>") return 0;
    const m3 = /^[^:]+:\/\/([^/]*)(\/.*)?$/.exec(p3);
    const host2 = m3 ? m3[1] : p3;
    const path = m3 ? m3[2] || "" : "";
    return (host2.includes("*") ? 0 : 1e4) + host2.replace(/\*/g, "").length * 10 + path.replace(/\*/g, "").length;
  }

  // .build-deps/UserscriptPP/core/lib/sites.js
  var logger = new Logger("Sites", "#5eead4");
  var GENERIC = Object.freeze({ id: "generic", name: "Generic", matches: [], generic: true });
  var registry = /* @__PURE__ */ new Map();
  var current = null;
  var runtimeSwitchListeners = /* @__PURE__ */ new Set();
  var ID_RE = /^[a-z0-9-]+$/;
  function defineSite(def) {
    if (!def || typeof def !== "object") throw new Error("defineSite 需要一个对象");
    if (!ID_RE.test(def.id || "")) throw new Error(`站点 ID 只能是小写字母、数字和 -:${def.id}`);
    if (def.id === GENERIC.id) throw new Error("generic 是保留的站点 ID");
    if (!def.name) throw new Error(`站点 ${def.id} 缺少 name`);
    if (!Array.isArray(def.matches) || !def.matches.length) throw new Error(`站点 ${def.id} 缺少 matches`);
    return def;
  }
  function addSite(def, { runtime: runtime2 = false } = {}) {
    defineSite(def);
    if (registry.has(def.id)) {
      logger.warn(`站点 ${def.id} 已注册,忽略`);
      return false;
    }
    if (runtime2 && def.driver) {
      logger.warn(`运行时注册的站点 ${def.id} 不能使用打包器驱动,已忽略 driver`);
      def = { ...def, driver: void 0 };
    }
    registry.set(def.id, def);
    return true;
  }
  var score = (def, url) => {
    if (!matchesUrl(def.matches, url)) return -1;
    if (def.excludeMatches && matchesUrl(def.excludeMatches, url)) return -1;
    return Math.max(...def.matches.filter((p3) => matchesUrl([p3], url)).map(specificity));
  };
  function pickSite(url = location.href, candidates3 = [...registry.values()]) {
    let best = null, bestScore = -1, tie = false;
    for (const def of candidates3) {
      const s3 = score(def, url);
      if (s3 < 0) continue;
      if (s3 > bestScore) {
        best = def;
        bestScore = s3;
        tie = false;
      } else if (s3 === bestScore) tie = true;
    }
    if (best && tie) logger.warn(`多个站点同样匹配当前网址,使用 ${best.id}`);
    return best;
  }
  function selectSite(url = location.href) {
    current = pickSite(url) || GENERIC;
    return current;
  }
  var getSite = () => current || GENERIC;
  var isGeneric = () => getSite() === GENERIC;
  var isSite = (id) => getSite().id === id;
  var getSites = () => [...registry.values()];
  var getSiteById = (id) => registry.get(id) || (id === GENERIC.id ? GENERIC : null);
  var siteKey = () => isGeneric() ? location.hostname || "local" : getSite().id;
  function switchTo(def) {
    if (!isGeneric() || current === def) return false;
    if (pickSite(location.href, [def]) !== def) return false;
    current = def;
    for (const fn2 of [...runtimeSwitchListeners]) {
      try {
        fn2(def);
      } catch (e3) {
        logger.error("站点切换监听者出错", e3);
      }
    }
    return true;
  }

  // .build-deps/UserscriptPP/core/ui/react.js
  var bundled = Object.freeze({
    name: "preact",
    site: false,
    React: compat_module_exports,
    createRoot: (container2) => ({ render: (v3) => nn(v3, container2), unmount: () => nn(null, container2) }),
    createPortal: $2,
    flushSync: bn ?? ((fn2) => fn2())
  });
  var locked = null;
  var siteReadyFlag = false;
  function markSiteReady() {
    siteReadyFlag = true;
  }
  var INTERACTIVE_WAIT_MS = 1500;
  var wantedAt = 0;
  function wantUi() {
    if (!wantedAt) wantedAt = Date.now();
  }
  function getRenderer() {
    if (locked) return locked;
    const site = getSite();
    if (typeof site.renderer === "function") {
      let r3 = null;
      try {
        r3 = site.renderer();
      } catch {
        r3 = null;
      }
      if (r3 && r3.React && typeof r3.createRoot === "function") return locked = Object.freeze({ name: "site", site: true, flushSync: (fn2) => fn2(), ...r3 });
      if (!siteReadyFlag && !(wantedAt && Date.now() - wantedAt >= INTERACTIVE_WAIT_MS)) return null;
      if (!siteReadyFlag) console.info(`[Userscript++] 站点渲染器 ${INTERACTIVE_WAIT_MS} ms 内没就绪,界面改用内置渲染器`);
    }
    return locked = bundled;
  }
  var getReact = () => getRenderer()?.React ?? null;
  var usingSiteRenderer = () => !!getRenderer()?.site;
  function siteComponent(name) {
    if (!usingSiteRenderer() || diag.noSiteComponents) return null;
    const c3 = getSite().components;
    try {
      return (typeof c3 === "function" ? c3(name) : c3?.[name]) ?? null;
    } catch {
      return null;
    }
  }
  var Fragment = Symbol.for("react.fragment");
  function h(type, props, ...children) {
    const R3 = getReact();
    if (!R3) throw new Error("Userscript++: 渲染器尚未就绪");
    if (type === Fragment) type = R3.Fragment;
    return R3.createElement(type, props, ...children);
  }
  var hook = (name) => (...args) => getReact()[name](...args);
  var useState = hook("useState");
  var useEffect = hook("useEffect");
  var useLayoutEffect = hook("useLayoutEffect");
  var useMemo = hook("useMemo");
  var useRef = hook("useRef");
  var useCallback = hook("useCallback");
  var useReducer = hook("useReducer");
  var useContext = hook("useContext");
  var useId = hook("useId");
  var useSyncExternalStore = hook("useSyncExternalStore");
  function useForceUpdate() {
    const [, f3] = useReducer((x4) => x4 + 1, 0);
    return f3;
  }
  function useSubscription(subscribe6) {
    const force = useForceUpdate();
    useEffect(() => subscribe6(() => force()), []);
  }
  var EBs = /* @__PURE__ */ new WeakMap();
  function getErrorBoundary() {
    const R3 = getReact();
    if (!R3) return null;
    if (EBs.has(R3)) return EBs.get(R3);
    class ErrorBoundary2 extends R3.Component {
      constructor(props) {
        super(props);
        this.state = { error: null };
      }
      static getDerivedStateFromError(error) {
        return { error };
      }
      componentDidCatch(error, info) {
        console.error("[Userscript++] 组件渲染出错", this.props.label || "", error, info?.componentStack);
        this.props.onError?.(error);
      }
      render() {
        if (this.state.error) {
          const fb = this.props.fallback;
          return typeof fb === "function" ? fb(this.state.error) : fb ?? null;
        }
        return this.props.children ?? null;
      }
    }
    EBs.set(R3, ErrorBoundary2);
    return ErrorBoundary2;
  }
  function ErrorBoundary(props) {
    const C4 = getErrorBoundary();
    return C4 ? h(C4, props) : props.children;
  }
  ErrorBoundary.wrap = (Component, fallback2 = null) => {
    const Wrapped = (props) => h(ErrorBoundary, { fallback: fallback2, label: Component.displayName || Component.name }, h(Component, props));
    Wrapped.displayName = `UsppBoundary(${Component.displayName || Component.name || "Component"})`;
    return Wrapped;
  };

  var clamp = (n2, min, max) => Math.min(max, Math.max(min, n2));
  var isRecord = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
  var uniqueId = (prefix) => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  var truncate = (text, max) => text.length > max ? `${text.slice(0, max - 1)}…` : text;
  var normalizeText = (text) => text.replaceAll(/[​-‍﻿]/g, "").replaceAll(/\s+/g, " ").trim();
  function pluralize(count2, word) {
    return `${count2} ${word}${count2 === 1 ? "" : "s"}`;
  }
  async function copyToClipboard(text) {
    if (typeof GM_setClipboard === "function") {
      GM_setClipboard(text, "text");
      return;
    }
    await navigator.clipboard.writeText(text);
  }
  function parseJson(text) {
    try {
      return JSON.parse(text);
    } catch {
      return void 0;
    }
  }
  var pageWindow = typeof unsafeWindow !== "undefined" ? unsafeWindow : typeof window !== "undefined" ? window : globalThis;
  var HTTP_OK = 200;
  var HTTP_REDIRECT = 300;
  function download(url) {
    return new Promise((resolve, reject) => GM_xmlhttpRequest({
      url,
      responseType: "arraybuffer",
      onload: ({ status, response }) => status >= HTTP_OK && status < HTTP_REDIRECT ? resolve(response) : reject(new Error(`HTTP ${status}`)),
      onerror: () => reject(new Error("Request failed")),
      ontimeout: () => reject(new Error("Request timed out"))
    }));
  }

  var Logger2 = class {
    constructor(tag) {
      this.tag = tag;
    }
    log(level, args) {
      console[level](`[Bloom++] [${this.tag}]`, ...args);
    }
    debug(...args) {
      this.log("debug", args);
    }
    info(...args) {
      this.log("info", args);
    }
    warn(...args) {
      this.log("warn", args);
    }
    error(...args) {
      this.log("error", args);
    }
  };

  var logger2 = new Logger2("Storage");
  function readStored(key) {
    try {
      return localStorage.getItem(key) ?? void 0;
    } catch {
      return;
    }
  }
  function writeStored(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e3) {
      logger2.warn("localStorage write failed", e3);
    }
  }
  function removeStored(key) {
    try {
      localStorage.removeItem(key);
    } catch (e3) {
      logger2.warn("localStorage delete failed", e3);
    }
  }
  function watchStored(key, onChange) {
    addEventListener("storage", (event) => {
      if (event.key === key) onChange(event.newValue);
    });
  }

  function definePlugin(plugin) {
    const factory = function bloomPluginFactory(U3) {
      const { adapt } = definePlugin;
      return adapt ? adapt(U3, plugin) : plugin;
    };
    for (const key of Object.keys(plugin)) {
      Object.defineProperty(factory, key, {
        configurable: true,
        enumerable: true,
        writable: true,
        value: plugin[key]
      });
    }
    return factory;
  }

  var Uref = null;
  function bindApi(U3) {
    Uref = U3;
  }
  function getU() {
    return Uref;
  }
  var usppNameOf = (name) => name === "Settings" ? "settings" : name;
  var bloomNameOf = (name) => name === "settings" ? "Settings" : name;

  var STORAGE_KEY = "BloomSettings";
  var SAVE_DELAY_MS = 100;
  var bag = { plugins: {} };
  var listeners = /* @__PURE__ */ new Set();
  var unsaved = /* @__PURE__ */ new Set();
  var saveTimer;
  function parseBag(raw2) {
    let value = raw2;
    for (let depth = 0; typeof value === "string" && depth < 2; depth++) value = parseJson(value);
    if (!isRecord(value) || !isRecord(value.plugins) || !Object.keys(value.plugins).length) return null;
    return value;
  }
  var unsavedKey = (plugin, key) => `${plugin}
${key}`;
  function save() {
    saveTimer = void 0;
    unsaved.clear();
    writeStored(STORAGE_KEY, bag);
  }
  function adopt(raw2) {
    const next = parseBag(raw2);
    if (!next) return;
    const changed = [];
    for (const plugin of /* @__PURE__ */ new Set([...Object.keys(bag.plugins), ...Object.keys(next.plugins)])) {
      const row3 = bag.plugins[plugin] ??= {};
      const incoming = isRecord(next.plugins[plugin]) ? next.plugins[plugin] : {};
      for (const key of /* @__PURE__ */ new Set([...Object.keys(row3), ...Object.keys(incoming)])) {
        if (unsaved.has(unsavedKey(plugin, key)) || JSON.stringify(row3[key]) === JSON.stringify(incoming[key])) continue;
        if (incoming[key] === void 0) delete row3[key];
        else row3[key] = incoming[key];
        changed.push([plugin, key]);
      }
    }
    for (const [plugin, key] of changed) for (const listener of listeners) listener(plugin, key);
  }
  function flushSettings() {
    if (!saveTimer) return;
    clearTimeout(saveTimer);
    save();
  }
  function readFromUspp(plugin, key) {
    const U3 = getU();
    if (!U3) return void 0;
    const name = usppNameOf(plugin);
    if (key === "enabled") {
      if (typeof U3.isPluginEnabled === "function") return U3.isPluginEnabled(name);
      const row4 = U3.PlainSettings?.plugins?.[name];
      return isRecord(row4) ? row4.enabled : void 0;
    }
    const store = U3.plugins?.[name]?.settings?.store;
    if (store && key in store) return store[key];
    const row3 = U3.PlainSettings?.plugins?.[name];
    return isRecord(row3) ? row3[key] : void 0;
  }
  var readSetting = (plugin, key) => {
    const uspp = readFromUspp(plugin, key);
    if (uspp !== void 0) return uspp;
    return bag.plugins[plugin]?.[key];
  };
  function writeToUspp(plugin, key, value) {
    const U3 = getU();
    if (!U3) return;
    const name = usppNameOf(plugin);
    if (key === "enabled") {
      if (typeof value === "boolean") U3.setPluginEnabled?.(name, value);
      return;
    }
    const store = U3.plugins?.[name]?.settings?.store;
    if (store) {
      if (value === void 0) delete store[key];
      else store[key] = value;
      return;
    }
    const plain = U3.PlainSettings?.plugins;
    if (plain) {
      const row3 = plain[name] ?? (plain[name] = {});
      if (value === void 0) delete row3[key];
      else row3[key] = value;
    }
  }
  function writeSetting(plugin, key, value) {
    writeToUspp(plugin, key, value);
    const row3 = bag.plugins[plugin] ??= {};
    if (value === void 0) delete row3[key];
    else row3[key] = value;
    unsaved.add(unsavedKey(plugin, key));
    clearTimeout(saveTimer);
    saveTimer = setTimeout(save, SAVE_DELAY_MS);
    for (const listener of listeners) listener(plugin, key);
  }
  var bridged = false;
  function bridgeSettingsStore() {
    const U3 = getU();
    if (bridged || typeof U3?.SettingsStore?.addPrefixChangeListener !== "function") return;
    bridged = true;
    U3.SettingsStore.addPrefixChangeListener("plugins.", (_value, path) => {
      const parts = String(path).split(".");
      if (parts.length < 3) return;
      const plugin = bloomNameOf(parts[1]);
      const key = parts.slice(2).join(".");
      const next = readFromUspp(plugin, key);
      const row3 = bag.plugins[plugin] ??= {};
      if (JSON.stringify(row3[key]) === JSON.stringify(next)) return;
      if (next === void 0) delete row3[key];
      else row3[key] = next;
      unsaved.add(unsavedKey(plugin, key));
      clearTimeout(saveTimer);
      saveTimer = setTimeout(save, SAVE_DELAY_MS);
      for (const listener of listeners) listener(plugin, key);
    });
  }
  function onSettingChange(listener) {
    listeners.add(listener);
    return () => void listeners.delete(listener);
  }
  function defaultValue(def) {
    return def.type === "component" /* COMPONENT */ ? void 0 : def.default;
  }
  function definePluginSettings(def) {
    const settings28 = {
      def,
      pluginName: "",
      store: new Proxy({}, {
        get: (_3, key) => readSetting(settings28.pluginName, key) ?? (def[key] && defaultValue(def[key])),
        set: (_3, key, value) => {
          writeSetting(settings28.pluginName, key, value);
          return true;
        }
      }),
      reset() {
        for (const key of Object.keys(def)) {
          if (def[key].type !== "custom" /* CUSTOM */ && readSetting(settings28.pluginName, key) !== void 0) writeSetting(settings28.pluginName, key);
        }
      }
    };
    return settings28;
  }
  var listSetting = (key) => {
    const read2 = () => {
      const value = readSetting("Settings", key);
      return Array.isArray(value) ? value.filter((item) => typeof item === "string") : [];
    };
    return {
      has: (name) => read2().includes(name),
      list: read2,
      toggle(name) {
        const current5 = read2();
        writeSetting("Settings", key, current5.includes(name) ? current5.filter((item) => item !== name) : [name, ...current5]);
      }
    };
  };
  var pinnedPlugins = listSetting("pinnedPlugins");
  var starredPlugins = listSetting("starredPlugins");
  if (typeof addEventListener === "function") addEventListener("pagehide", flushSettings);
  if (typeof window !== "undefined") watchStored(STORAGE_KEY, adopt);

  var ready_exports2 = {};
  __export(ready_exports2, {
    isHostReady: () => isHostReady2,
    isHydrated: () => isHydrated2,
    whenBody: () => whenBody,
    whenDomReady: () => whenDomReady,
    whenHostReady: () => whenHostReady2
  });

  var ready_exports = {};
  __export(ready_exports, {
    isHostReady: () => isHostReady,
    isHydrated: () => isHydrated,
    whenBody: () => whenBody,
    whenDomReady: () => whenDomReady,
    whenHostReady: () => whenHostReady
  });
  var HOST_READY_CAP_MS = 8e3;
  var HYDRATION_POLL_MS = 100;
  var REACT_ROOT = "__reactContainer$";
  var REACT_FIBER = "__reactFiber$";
  function whenDomReady() {
    if (document.readyState !== "loading") return Promise.resolve();
    return new Promise((resolve) => document.addEventListener("DOMContentLoaded", () => resolve(), { once: true }));
  }
  var hasExpando = (target2, prefix) => Object.keys(target2.wrappedJSObject ?? target2).some((key) => key.startsWith(prefix));
  var isHydrated = (el) => !hasExpando(document, REACT_ROOT) || hasExpando(el, REACT_FIBER);
  var isHostReady = () => !!document.body && hasExpando(document.body, REACT_FIBER);
  function whenBody() {
    if (document.body) return Promise.resolve();
    return new Promise((resolve) => {
      const observer = new MutationObserver(() => {
        if (!document.body) return;
        observer.disconnect();
        resolve();
      });
      observer.observe(document, { childList: true, subtree: true });
    });
  }
  async function whenHostReady() {
    await whenBody();
    const deadline = Date.now() + HOST_READY_CAP_MS;
    while (!hasExpando(document.body, REACT_FIBER) && Date.now() < deadline) await new Promise((resolve) => setTimeout(resolve, HYDRATION_POLL_MS));
  }

  var selectors_exports = {};
  __export(selectors_exports, {
    Sel: () => Sel
  });
  var Sel = {
    rail: "[data-app-navigation-rail]",
    sidebarScroll: "[data-app-action-sidebar-scroll], [data-slate-sidebar-content]:not([inert])",
    sidebars: "[data-app-action-sidebar-scroll], [data-slate-sidebar-content]:not([inert]), [data-app-navigation-rail]",
    menuButton: 'button[aria-haspopup="menu"]',
    oldSidebar: "[data-app-action-sidebar-scroll]",
    oldRail: "[data-app-navigation-rail]",
    oldProfile: 'button[aria-label="Open profile menu" i]',
    conversationSidebar: "#app-shell-sidebar, aside.app-shell-left-panel",
    threadRow: "[data-app-action-sidebar-thread-row]",
    threadSelected: "[data-app-action-sidebar-thread-row][data-app-action-sidebar-thread-selected='true']",
    threadTitle: "[data-app-action-sidebar-thread-title]",
    projectRow: "[data-app-action-sidebar-project-row]",
    projectLabel: "[data-app-action-sidebar-project-label]",
    destination: "[data-sidebar-destination]",
    conversationLink: "[data-app-action-sidebar-thread-row]",
    timelineScroll: "[data-app-action-timeline-scroll]",
    conversationTarget: "[data-chatgpt-conversation-selection-target]",
    newTurn: "[data-turn-key]",
    oldTurn: "[data-turn-key]",
    turn: "[data-turn-key]",
    messageUnit: "[data-chatgpt-search-message-ids], [data-content-search-unit-key]",
    oldMessage: "[data-message-id], [data-history-message-id]",
    authorRole: "[data-message-author-role], [data-conversation-role]",
    userBubble: '[class~="group/user-message"], [data-user-message-bubble]',
    assistantReply: "[data-response-annotation-target]",
    assistantSentTime: "[data-assistant-message-sent-time]",
    oldThread: "[data-app-action-timeline-scroll]",
    turnActions: '.turn-action-controls, [class*="turn-action-controls"]',
    readAloud: 'button:is([aria-label="Read aloud" i], [aria-label^="Read aloud" i], [aria-label="Stop reading" i], [aria-label^="Stop reading" i], [aria-label="朗读"], [aria-label^="朗读"], [aria-label="停止朗读"], [data-testid*="read-aloud" i])',
    generatedImage: '[class~="group/generated-image-preview"], img[alt="Generated image"]',
    markdown: ".markdown, .prose, [data-markdown-han-text]",
    userBody: '.whitespace-pre-wrap, [class~="group/user-message"], [data-user-message-bubble]',
    searchUnit: "[data-chatgpt-search-unit-key], [data-content-search-unit-key]",
    assistantMarkdown: "[data-markdown-text-style='assistant-message']",
    activityHeader: '[class*="group/activity-header"]',
    recovery: ".text-chatgpt-recovery, [class*='recovery']",
    turnBusy: '[role="status"][aria-busy="true"], .result-streaming',
    composer: "[data-chatgpt-composer], [data-composer-input], [data-codex-composer-root]",
    composerInput: '[data-composer-input] [contenteditable="true"].ProseMirror, [contenteditable="true"].ProseMirror',
    composerConversation: "[data-above-composer-conversation-id]",
    oldComposerForm: "[data-chatgpt-composer], [data-codex-composer-root]",
    sendButton: 'button[aria-label="Send" i], button[aria-label="Send prompt" i], button[aria-label="Send message" i]',
    stopButton: 'button[aria-label="Stop" i], button[aria-label^="Stop " i], button[aria-label="停止" i], button[aria-label^="停止"]',
    composerFooter: "[data-chatgpt-composer], [data-codex-composer-root]",
    modelTrigger: 'button[aria-label="Model selector" i], button[aria-label="Select ChatGPT model" i], [data-chatgpt-composer] button[aria-haspopup="menu"]',
    modelItem: '[role="menu"] [role="menuitemradio"], [role="menu"] [role="menuitem"]',
    effortSlider: '[role="menu"] [data-reasoning-slider]',
    homeHeading: 'main h1:not([aria-hidden="true"]), [role="main"] h1:not([aria-hidden="true"]), [data-testid="home-heading"], [data-homepage-takeover] h1, .heading-xl, [class~="heading-xl"]',
    headerMore: 'button[aria-label="More" i], button[aria-label="更多"], button[aria-label="Chat actions" i], button[aria-label="聊天操作"], button[aria-label="对话操作"], button.conversation-header-control[aria-haspopup="menu"], [data-app-shell-header-toolbar] button[aria-haspopup="menu"]',
    headerTitle: "[data-thread-title], [data-thread-title-trigger]",
    profile: 'button[aria-label="Open profile menu" i]',
    settingsNav: 'nav[aria-label="Settings" i], nav[aria-label="设置"], nav[aria-label="設定"]',
    settingsAccountName: "#account-name",
    settingsAccountUsername: "#account-username",
    settingsAccountEmail: "#account-email",
    settingsAccountPlan: "#account-plan",
    settingsAccountAge: "#account-age-verification",
    rightPanel: "aside[data-app-shell-focus-area='right-panel']",
    summaryPanel: "[data-summary-panel-variant]"
  };

  var HOST_READY_CAP_MS2 = 8e3;
  var HYDRATION_POLL_MS2 = 100;
  var REACT_FIBER2 = "__reactFiber$";
  var hasExpando2 = (target2, prefix) => Object.keys(target2.wrappedJSObject ?? target2).some((key) => key.startsWith(prefix));
  var shellRoot = () => document.querySelector(Sel.rail) ?? document.body;
  var isHydrated2 = (el) => hasExpando2(el, REACT_FIBER2);
  var isHostReady2 = () => {
    const root4 = shellRoot();
    return !!root4 && hasExpando2(root4, REACT_FIBER2);
  };
  async function whenHostReady2() {
    await whenBody();
    const deadline = Date.now() + HOST_READY_CAP_MS2;
    while (!isHostReady2() && Date.now() < deadline) await new Promise((resolve) => setTimeout(resolve, HYDRATION_POLL_MS2));
  }

  var PACKAGE_VERSION = "2.1.10";
  function isAppProtocol() {
    try {
      return typeof location !== "undefined" && location.protocol === "app:";
    } catch {
      return false;
    }
  }
  function isAppHost() {
    const flag = globalThis.BLOOM_APP;
    if (typeof flag === "boolean") return flag;
    return isAppProtocol();
  }
  function bloomVersion() {
    const value = globalThis.BLOOM_VERSION;
    if (typeof value === "string" && value) return value;
    return PACKAGE_VERSION;
  }

  function pickHost(web, app) {
    return isAppProtocol() ? app : web;
  }
  function bridgeValue(read2, sample) {
    if (typeof sample === "function") {
      return ((...args) => read2()(...args));
    }
    return new Proxy({}, {
      get(_t, prop) {
        const target2 = read2();
        const value = target2[prop];
        return typeof value === "function" ? value.bind(target2) : value;
      },
      set(_t, prop, value) {
        read2()[prop] = value;
        return true;
      },
      has(_t, prop) {
        return prop in read2();
      }
    });
  }

  var impl = () => pickHost(ready_exports, ready_exports2);
  var whenDomReady2 = bridgeValue(() => impl().whenDomReady, whenDomReady);
  var whenBody2 = bridgeValue(() => impl().whenBody, whenBody);
  var whenHostReady3 = bridgeValue(() => impl().whenHostReady, whenHostReady);
  var isHydrated3 = bridgeValue(() => impl().isHydrated, isHydrated);
  var isHostReady3 = bridgeValue(() => impl().isHostReady, isHostReady);

  var logger3 = new Logger2("Styles");
  var sheets = /* @__PURE__ */ new Map();
  var owned = /* @__PURE__ */ new Set();
  var elements = /* @__PURE__ */ new Map();
  var adoptable = true;
  var safeId = (id) => id.replaceAll(/[^A-Za-z0-9_-]/g, "_");
  var stampRule = (id) => `:where(:root){--bloom-sheet-${safeId(id)}:1}`;
  var withStamp = (id, css9) => `${stampRule(id)}${css9}`;
  var styleElementId = (id) => `bloom-style-${id}`;
  function sheetText(sheet) {
    try {
      return [...sheet.cssRules].map((rule) => rule.cssText).join("\n");
    } catch {
      return "";
    }
  }
  function sheetHasId(sheet, id) {
    const text = sheetText(sheet);
    if (!text) return false;
    if (text.includes(`--bloom-sheet-${safeId(id)}`)) return true;
    if (id === "plugin-StreamerMode") return text.includes("blur(6px)") && (text.includes("data-app-action-sidebar-thread-title") || text.includes("data-bloom-streamer-open"));
    if (id === "plugin-WiderChat") return text.includes("--composer-adjacent-max-width") && text.includes("--thread-content-max-width");
    if (id === "plugin-ComposerOpacity") return text.includes("--composer-layout-surface-backdrop-filter") || text.includes("--composer-layout-surface-background") && text.includes("color-mix");
    return false;
  }
  function isBloomSheet(sheet) {
    const text = sheetText(sheet);
    if (!text) return false;
    return text.includes("--bloom-sheet-");
  }
  function adopt2() {
    const host2 = document.adoptedStyleSheets.filter((sheet) => !owned.has(sheet) && !isBloomSheet(sheet));
    document.adoptedStyleSheets = [...host2, ...sheets.values()];
  }
  function mount(style) {
    if (document.readyState === "loading" || style.parentNode === document.head) return;
    document.head.append(style);
  }
  function registerElement(id, css9) {
    let style = elements.get(id);
    if (!style) {
      style = document.createElement("style");
      style.id = styleElementId(id);
      elements.set(id, style);
    }
    if (style.textContent !== css9) style.textContent = css9;
    mount(style);
  }
  function registerStyle(id, css9) {
    const marked = withStamp(id, css9);
    if (adoptable) {
      try {
        let sheet = sheets.get(id);
        if (!sheet) {
          sheet = new pageWindow.CSSStyleSheet();
          sheets.set(id, sheet);
          owned.add(sheet);
        }
        sheet.replaceSync(marked);
        adopt2();
        return;
      } catch (e3) {
        logger3.warn("Constructed style sheets unavailable, using <style> after parsing", e3);
        adoptable = false;
        const sheet = sheets.get(id);
        if (sheet) owned.delete(sheet);
        sheets.delete(id);
      }
    }
    registerElement(id, marked);
  }
  function removeStyle(id) {
    const sheet = sheets.get(id);
    if (sheet) {
      owned.delete(sheet);
      sheets.delete(id);
    }
    elements.get(id)?.remove();
    elements.delete(id);
    for (const el of document.querySelectorAll(`style[id="${styleElementId(id)}"]`)) el.remove();
    try {
      document.adoptedStyleSheets = document.adoptedStyleSheets.filter((item) => item !== sheet && !sheetHasId(item, id));
      if (adoptable) adopt2();
    } catch {
    }
  }
  function dropBloomStyles() {
    sheets.clear();
    owned.clear();
    for (const style of elements.values()) style.remove();
    elements.clear();
    for (const el of document.querySelectorAll("style[id^='bloom-style-']")) el.remove();
    try {
      document.adoptedStyleSheets = document.adoptedStyleSheets.filter((sheet) => !isBloomSheet(sheet));
    } catch {
    }
  }
  var classNameFactory = (prefix) => (...names) => names.map((name) => prefix + name).join(" ");
  var classes = (...names) => names.filter(Boolean).join(" ");
  var hideRule = (selectors) => selectors.length ? `${selectors.map((selector) => `${selector}:not([data-bloom])`).join(",")}{display:none!important}` : "";

  var logger4 = new Logger2("Dom");
  function h4(tag, props = {}, ...children) {
    const el = document.createElement(tag);
    if (props.class) el.className = props.class;
    if (props.text != null) el.textContent = props.text;
    if (props.title) el.title = props.title;
    for (const [name, value] of Object.entries(props.attrs ?? {})) el.setAttribute(name, value);
    for (const [type, handler] of Object.entries(props.on ?? {})) el.addEventListener(type, handler);
    for (const child of children) if (child) el.append(child);
    return el;
  }
  var svgTemplate;
  function svg(markup) {
    svgTemplate ??= document.createElement("template");
    svgTemplate.innerHTML = markup.trim();
    return svgTemplate.content.firstElementChild.cloneNode(true);
  }
  var isVisible = (el) => el instanceof HTMLElement && el.isConnected && el.getClientRects().length > 0 && !el.closest("[inert]");
  var visible = (selector, root4 = document) => [...root4.querySelectorAll(selector)].find(isVisible) ?? null;
  var HIDDEN_FRAME_MS = 16;
  var TICKER_SOURCE = "onmessage=event=>setInterval(()=>postMessage(0),event.data)";
  function every(fn2, ms) {
    const timer4 = setInterval(fn2, ms);
    let worker;
    try {
      worker = new Worker(URL.createObjectURL(new Blob([TICKER_SOURCE], { type: "text/javascript" })));
      worker.addEventListener("message", fn2);
      worker.postMessage(ms);
    } catch {
      worker = void 0;
    }
    return () => {
      clearInterval(timer4);
      worker?.terminate();
    };
  }
  function nextFrame(fn2) {
    if (document.hidden) setTimeout(fn2, HIDDEN_FRAME_MS);
    else requestAnimationFrame(fn2);
  }
  function frameScheduler(fn2) {
    let queued = false;
    return () => {
      if (queued) return;
      queued = true;
      nextFrame(() => {
        queued = false;
        try {
          fn2();
        } catch (e3) {
          logger4.error("Scheduled task failed", e3);
        }
      });
    };
  }
  var watchers = /* @__PURE__ */ new Set();
  var pending = [];
  var bodyObserver;
  var observedBody = null;
  var bodyWaiter;
  function notifyWatchers(list2, batch) {
    for (const watcher of list2) {
      try {
        watcher(batch);
      } catch (e3) {
        logger4.error("Body watcher failed", e3);
      }
    }
  }
  var flushWatchers = frameScheduler(() => {
    const batch = pending;
    pending = [];
    notifyWatchers([...watchers], batch);
  });
  function attachBodyObserver() {
    if (!watchers.size) return false;
    const { body } = document;
    if (bodyObserver && observedBody === body && body?.isConnected) return true;
    bodyObserver?.disconnect();
    bodyObserver = void 0;
    observedBody = null;
    if (!body) return false;
    const observer = new MutationObserver((mutations) => {
      pending.push(...mutations);
      flushWatchers();
    });
    observer.observe(body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["inert", "src", "aria-busy", "data-testid", "aria-label", "data-state", "hidden"]
    });
    bodyObserver = observer;
    observedBody = body;
    return true;
  }
  function waitForBody() {
    if (bodyWaiter || bodyObserver) return;
    bodyWaiter = new MutationObserver(() => {
      if (!document.body) return;
      bodyWaiter?.disconnect();
      bodyWaiter = void 0;
      if (!attachBodyObserver()) return;
      notifyWatchers([...watchers], []);
    });
    bodyWaiter.observe(document, { childList: true, subtree: true });
  }
  function watchBody(watcher) {
    watchers.add(watcher);
    if (attachBodyObserver()) {
      watcher([]);
    } else {
      waitForBody();
    }
    return () => {
      watchers.delete(watcher);
      if (watchers.size) return;
      bodyWaiter?.disconnect();
      bodyWaiter = void 0;
      bodyObserver?.disconnect();
      bodyObserver = void 0;
      observedBody = null;
      pending = [];
    };
  }
  var ownNode = (node) => node instanceof Element && (node.hasAttribute("data-bloom") || !!node.closest("[data-bloom]"));
  var hostMutations = (mutations) => !mutations.length || mutations.some((m3) => !ownNode(m3.target));
  var cssContent = (text) => `"${text.replaceAll("\\", "\\\\").replaceAll('"', '\\"').replaceAll("\n", "\\A ")}"`;
  function overlayText(el, text) {
    if (text == null) {
      el.removeAttribute("data-bloom-text");
      el.style.removeProperty("--bloom-text-size");
      el.style.removeProperty("--bloom-text");
      return;
    }
    el.style.setProperty("--bloom-text", cssContent(text));
    if (el.getAttribute("data-bloom-text") === text) return;
    el.setAttribute("data-bloom-text", text);
  }

  var logger5 = new Logger2("PluginManager");
  var plugins = /* @__PURE__ */ new Map();
  var started = /* @__PURE__ */ new Set();
  var reached = /* @__PURE__ */ new Set();
  var stateListeners = /* @__PURE__ */ new Set();
  var issues = /* @__PURE__ */ new Map();
  var NEW_PLUGIN_MS = 2 * 24 * 60 * 60 * 1e3;
  function registerPlugins(list2) {
    for (const plugin of list2) {
      if (plugin.settings) plugin.settings.pluginName = plugin.name;
      plugins.set(plugin.name, plugin);
    }
  }
  var knownPlugins = () => {
    const value = readSetting("Settings", "knownPlugins");
    return isRecord(value) ? value : null;
  };
  var isNewPlugin = (name) => {
    const seen2 = knownPlugins()?.[name];
    return !!seen2 && Date.now() - seen2 < NEW_PLUGIN_MS;
  };
  var pluginIssue = (name) => issues.get(name);
  function notifyState() {
    for (const listener of stateListeners) listener();
  }
  function setPluginIssue(name, missing) {
    const current5 = issues.get(name);
    if (missing ? current5?.join("\n") === missing.join("\n") : !current5) return;
    if (missing) issues.set(name, missing);
    else issues.delete(name);
    notifyState();
  }
  var isPluginEnabled = (plugin) => {
    const U3 = getU();
    if (U3 && typeof U3.isPluginEnabled === "function") return !!plugin.required || U3.isPluginEnabled(usppNameOf(plugin.name));
    return !!plugin.required || (readSetting(plugin.name, "enabled") ?? !!plugin.enabledByDefault);
  };
  function usppPlugin(name) {
    return getU()?.plugins?.[usppNameOf(name)];
  }
  function markStarted(name, value) {
    if (value) started.add(name);
    else started.delete(name);
    const plugin = usppPlugin(name);
    if (plugin && typeof plugin === "object") plugin.started = value;
  }
  var isPluginStarted = (name) => started.has(name) || !!usppPlugin(name)?.started;
  var styleId = (plugin) => `plugin-${plugin.name}`;
  function applyStyles(plugin) {
    if (!plugin.styles) return;
    const css9 = typeof plugin.styles === "function" ? plugin.styles() : plugin.styles;
    if (css9) registerStyle(styleId(plugin), css9);
    else removeStyle(styleId(plugin));
  }
  function startPlugin(plugin) {
    if (isPluginStarted(plugin.name)) return;
    try {
      applyStyles(plugin);
      plugin.start?.();
      markStarted(plugin.name, true);
    } catch (e3) {
      markStarted(plugin.name, false);
      removeStyle(styleId(plugin));
      logger5.error(`Failed to start ${plugin.name}`, e3);
    }
  }
  function stopPlugin(plugin) {
    markStarted(plugin.name, false);
    removeStyle(styleId(plugin));
    try {
      plugin.stop?.();
    } catch (e3) {
      logger5.error(`Failed to stop ${plugin.name}`, e3);
    }
  }
  var phaseOf = (plugin) => plugin.startAt ?? "HostReady" /* HostReady */;
  var phaseReady = (plugin) => !reached.size || reached.has(phaseOf(plugin));
  function applyEnabled(plugin) {
    if (isPluginEnabled(plugin)) {
      if (phaseReady(plugin)) startPlugin(plugin);
      return;
    }
    stopPlugin(plugin);
  }
  function haltPlugin(plugin) {
    stopPlugin(plugin);
  }
  function runPlugin(plugin) {
    if (!isPluginEnabled(plugin)) return;
    if (!phaseReady(plugin)) return;
    startPlugin(plugin);
  }
  function setPluginEnabled(plugin, enabled) {
    const U3 = getU();
    if (U3 && typeof U3.setPluginEnabled === "function") U3.setPluginEnabled(usppNameOf(plugin.name), enabled);
    writeSetting(plugin.name, "enabled", enabled);
    flushSettings();
  }
  function sweepDisabled() {
    for (const plugin of plugins.values()) {
      if (plugin.required || isPluginEnabled(plugin)) continue;
      if (isPluginStarted(plugin.name)) stopPlugin(plugin);
      else removeStyle(styleId(plugin));
    }
  }
  var stopSweep;
  function watchDisabledPlugins() {
    stopSweep?.();
    stopSweep = watchBody(() => sweepDisabled());
  }
  function destroyPlugins() {
    stopSweep?.();
    stopSweep = void 0;
    for (const plugin of plugins.values()) stopPlugin(plugin);
    started.clear();
    reached.clear();
    issues.clear();
  }
  function onPluginStateChange(listener) {
    stateListeners.add(listener);
    return () => void stateListeners.delete(listener);
  }
  onSettingChange((name, key) => {
    const plugin = plugins.get(name);
    if (!plugin) return;
    if (key === "enabled") {
      if (typeof readSetting(name, "enabled") === "boolean") applyEnabled(plugin);
      notifyState();
      return;
    }
    if (!isPluginStarted(name)) return;
    try {
      applyStyles(plugin);
      plugin.onSettingsChange?.(key);
    } catch (e3) {
      logger5.error(`Settings change failed for ${name}`, e3);
    }
  });

  var stroke = (paths) => `<svg class="bloom-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
  var BLOSSOM_PATH = "M21.55 10.004a5.416 5.416 0 00-.478-4.501c-1.217-2.09-3.662-3.166-6.05-2.66A5.59 5.59 0 0010.831 1C8.39.995 6.224 2.546 5.473 4.838A5.553 5.553 0 001.76 7.496a5.487 5.487 0 00.691 6.5 5.416 5.416 0 00.477 4.502c1.217 2.09 3.662 3.165 6.05 2.66A5.586 5.586 0 0013.168 23c2.443.006 4.61-1.546 5.361-3.84a5.553 5.553 0 003.715-2.66 5.488 5.488 0 00-.693-6.497v.001z";
  var ICONS = {
    bloom: `<svg class="bloom-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="${BLOSSOM_PATH}"/><circle cx="12" cy="12" r="3" fill="var(--bloom-surface, #fff)"/></svg>`,
    close: stroke('<path d="M18 6 6 18M6 6l12 12"/>'),
    gear: stroke('<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>'),
    star: stroke('<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'),
    pin: stroke('<path d="M12 17v5M9 3h6l-1 6 3 3v2H7v-2l3-3z"/>'),
    info: stroke('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h0"/>'),
    search: stroke('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
    trash: stroke('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'),
    edit: stroke('<path d="M4 20h4L19 9l-4-4L4 16z"/>'),
    send: stroke('<path d="M12 19V5M5 12l7-7 7 7"/>'),
    copy: stroke('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>'),
    chevron: stroke('<path d="m6 9 6 6 6-6"/>'),
    play: stroke('<path d="M7 4v16l13-8z"/>'),
    plus: stroke('<path d="M12 5v14M5 12h14"/>'),
    check: stroke('<path d="m5 12 5 5 9-10"/>'),
    alert: stroke('<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16h0"/>'),
    bubble: stroke('<path d="M4 5h16v11H9l-5 4z"/>'),
    layout: stroke('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>'),
    eye: stroke('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
    eyeOff: stroke('<path d="M3 3l18 18M10.6 6.1A10 10 0 0 1 12 6c6 0 10 6 10 6a17 17 0 0 1-3.1 3.6M6.6 6.6A17 17 0 0 0 2 12s4 6 10 6a9.6 9.6 0 0 0 5.4-1.6"/>'),
    clock: stroke('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    list: stroke('<path d="M8 6h13M8 12h13M8 18h13M3 6h0M3 12h0M3 18h0"/>'),
    bell: stroke('<path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4zM10 21h4"/>'),
    history: stroke('<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 8v4l3 2"/>'),
    broom: stroke('<path d="m14 4 6 6M4 20l6-1 7-7-4-4-7 7z"/>'),
    width: stroke('<path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4"/>'),
    user: stroke('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
    share: stroke('<path d="M12 3v12M7 8l5-5 5 5M5 14v6h14v-6"/>'),
    mic: stroke('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
    queue: stroke('<path d="M4 6h16M4 12h16M4 18h10"/>'),
    favicon: stroke('<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="12" cy="12" r="3"/>'),
    spark: stroke('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>'),
    quote: stroke('<path d="M7 17a4 4 0 0 1-4-4V7h4M17 17a4 4 0 0 1-4-4V7h4"/>'),
    folder: stroke('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),
    ghost: stroke('<path d="M9 10h.01M15 10h.01M12 2a8 8 0 0 0-8 8v12l3-3 2.5 2.5L12 19l2.5 2.5L17 19l3 3V10a8 8 0 0 0-8-8z"/>')
  };
  var icon = (name) => svg(ICONS[name]);

  function promoteOverlay(el) {
    if (typeof el.showPopover !== "function") return;
    el.setAttribute("popover", "manual");
    try {
      el.showPopover();
    } catch {
      if (!el.matches(":popover-open")) el.removeAttribute("popover");
    }
  }
  function mountOverlay(el, host2 = document.body) {
    host2.append(el);
    promoteOverlay(el);
  }

  var TIP = "data-bloom-tip";
  var TIP_SIDE = "data-bloom-tip-side";
  var GAP_PX = 6;
  var CHROME_GAP_PX = 4;
  var EDGE_PX = 8;
  var CHROME_DELAY_MS = 200;
  var bubble;
  var current2 = null;
  var pending2 = null;
  var timer;
  function overlaps(left, top, width, height, el) {
    if (!el) return false;
    const box = el.getBoundingClientRect();
    return left < box.right && left + width > box.left && top < box.bottom && top + height > box.top;
  }
  function usedZoom(el) {
    const value = Number(getComputedStyle(el).zoom);
    return Number.isFinite(value) && value > 0 ? value : 1;
  }
  function place(target2, side2) {
    if (!bubble) return;
    const anchor = target2.getBoundingClientRect();
    const { width, height } = bubble.getBoundingClientRect();
    const gap2 = side2 ? CHROME_GAP_PX : GAP_PX;
    const midX = anchor.left + anchor.width / 2;
    const midY = anchor.top + anchor.height / 2;
    const leftOf = anchor.left - gap2 - width;
    const rightOf = anchor.right + gap2;
    const above = anchor.top - gap2 - height;
    const below = anchor.bottom + gap2;
    const clampX = (x4) => clamp(x4, EDGE_PX, innerWidth - width - EDGE_PX);
    const clampY = (y3) => clamp(y3, EDGE_PX, innerHeight - height - EDGE_PX);
    let left;
    let top;
    if (side2 === "right" || side2 === "left") {
      const preferRight = side2 === "right";
      const fitsRight = rightOf + width <= innerWidth - EDGE_PX;
      const fitsLeft = leftOf >= EDGE_PX;
      if (preferRight && fitsRight || !preferRight && !fitsLeft && fitsRight) left = rightOf;
      else if (fitsLeft) left = leftOf;
      else left = clampX(preferRight ? rightOf : leftOf);
      top = clampY(midY - height / 2);
    } else if (side2 === "bottom" || side2 === "top") {
      const preferBelow = side2 === "bottom";
      const fitsBelow = below + height <= innerHeight - EDGE_PX;
      const fitsAbove = above >= EDGE_PX;
      if (preferBelow && fitsBelow || !preferBelow && !fitsAbove && fitsBelow) top = below;
      else if (fitsAbove) top = above;
      else top = clampY(preferBelow ? below : above);
      left = clampX(midX - width / 2);
    } else {
      left = clampX(midX - width / 2);
      const fitsBelow = below + height <= innerHeight - EDGE_PX;
      top = fitsBelow ? below : above;
      if (overlaps(left, below, width, height, document.querySelector(".bloom-settings-tabs"))) {
        top = clampY(above);
      }
    }
    const zoom = usedZoom(bubble);
    bubble.style.left = `${left / zoom}px`;
    bubble.style.top = `${top / zoom}px`;
  }
  function render(target2) {
    current2 = target2;
    bubble ??= h4("div", { class: "bloom-root bloom-tooltip", attrs: { "role": "tooltip", "data-bloom": "tooltip" } });
    bubble.textContent = target2.getAttribute(TIP);
    const side2 = target2.getAttribute(TIP_SIDE);
    if (side2) bubble.setAttribute("data-side", side2);
    else bubble.removeAttribute("data-side");
    mountOverlay(bubble);
    place(target2, side2);
  }
  function show(target2) {
    if (target2 === current2 && bubble?.isConnected) return;
    if (target2 === pending2) return;
    pending2 = target2;
    clearTimeout(timer);
    timer = void 0;
    current2 = null;
    bubble?.remove();
    if (!target2) return;
    const delay = target2.hasAttribute(TIP_SIDE) ? CHROME_DELAY_MS : 0;
    const run = () => {
      timer = void 0;
      if (pending2 !== target2) return;
      render(target2);
    };
    if (delay) timer = setTimeout(run, delay);
    else run();
  }
  var tipTarget = (node) => node instanceof Element ? node.closest(`[${TIP}]`) : null;
  function useTooltips() {
    const controller9 = new AbortController();
    const options = { passive: true, signal: controller9.signal };
    document.addEventListener("pointerover", (event) => show(tipTarget(event.target)), options);
    document.addEventListener("pointerout", (event) => event.relatedTarget || show(null), options);
    document.addEventListener("focusin", (event) => event.target instanceof Element && event.target.matches(":focus-visible") && show(tipTarget(event.target)), options);
    document.addEventListener("focusout", () => show(null), options);
    document.addEventListener("pointerdown", () => show(null), options);
    return () => {
      controller9.abort();
      show(null);
    };
  }

  function switchControl(checked, onChange, label, locked2 = false) {
    const el = h4("button", {
      class: "bloom-switch",
      attrs: { "type": "button", "role": "switch", "aria-checked": String(checked), "aria-label": label, "data-bloom": "control", ...locked2 ? { "aria-disabled": "true" } : {} }
    });
    if (locked2) return el;
    el.addEventListener("click", (event) => {
      event.stopPropagation();
      const next = el.getAttribute("aria-checked") !== "true";
      el.setAttribute("aria-checked", String(next));
      if (onChange(next) === false) el.setAttribute("aria-checked", String(!next));
    });
    return el;
  }
  function button(label, onClick5, variant) {
    return h4("button", { class: classes("bloom-button", variant && `bloom-button-${variant}`), text: label, attrs: { type: "button", "data-bloom": "control" }, on: { click: onClick5 } });
  }
  function iconButton(name, label, onClick5, pressed) {
    const el = h4("button", { class: "bloom-icon-button", attrs: { "type": "button", "aria-label": label, "data-bloom": "control", [TIP]: label }, on: { click: onClick5 } }, icon(name));
    if (pressed != null) el.setAttribute("aria-pressed", String(pressed));
    return el;
  }
  function slider(value, min, max, step3, unit, onChange) {
    const input = h4("input", { attrs: { type: "range", min: String(min), max: String(max), step: String(step3) } });
    input.value = String(value);
    const output = h4("output", { text: `${input.value}${unit}` });
    input.addEventListener("input", () => {
      output.textContent = `${input.value}${unit}`;
      onChange(Number(input.value));
    });
    return h4("div", { class: "bloom-slider" }, input, output);
  }
  function select(value, options, onChange) {
    const el = h4("select", { class: "bloom-select" }, ...options.map((option) => h4("option", { text: option.label, attrs: { value: option.value } })));
    el.value = value;
    el.addEventListener("change", () => onChange(el.value));
    return el;
  }
  function textInput(value, onChange, placeholder = "", type = "text") {
    const el = h4("input", { class: "bloom-input", attrs: { type, placeholder } });
    el.value = value;
    el.addEventListener("change", () => onChange(el.value));
    return el;
  }

  var ENTRY_KEYS = ["showSidebarEntry", "showSidebarEntryOnHover", "showAccountMenuEntry"];
  var ENTRY_REVISION = 1;
  var ENTRY_DEFAULTS = {
    showSidebarEntry: true,
    showSidebarEntryOnHover: false,
    showAccountMenuEntry: false
  };
  var isEntryKey = (key) => Object.hasOwn(ENTRY_DEFAULTS, key);
  var entryOn = (key) => readSetting("Settings", key) ?? ENTRY_DEFAULTS[key];
  var keepEntry = (key, next) => !isEntryKey(key) || next !== false || ENTRY_KEYS.some((name) => name !== key && entryOn(name));
  function adoptEntryDefaults() {
    if (readSetting("Settings", "entryRevision") === ENTRY_REVISION) return;
    for (const key of ENTRY_KEYS) writeSetting("Settings", key);
    writeSetting("Settings", "entryRevision", ENTRY_REVISION);
  }

  var logger6 = new Logger2("Themes");
  var THEME_URL = /^https:\/\/\S+\.css(?:[?#]|$)/i;
  var META_NAME = /\/\*\*[^]*?@name[ \t]+([^\n*]+)/;
  var themeSettings = definePluginSettings({
    themes: { type: "custom" /* CUSTOM */, default: [] },
    quickCss: { type: "custom" /* CUSTOM */, default: "" },
    quickCssEnabled: { type: "custom" /* CUSTOM */, default: true }
  });
  async function fetchCss(url) {
    const css9 = new TextDecoder().decode(await download(url));
    if (!css9.trim()) throw new Error("Theme file is empty.");
    return css9;
  }
  var updateTheme = (id, patch2) => {
    themeSettings.store.themes = themeSettings.store.themes.map((theme) => theme.id === id ? { ...theme, ...patch2 } : theme);
  };
  var removeTheme = (id) => {
    themeSettings.store.themes = themeSettings.store.themes.filter((theme) => theme.id !== id);
  };
  async function addOnlineTheme(url) {
    if (!THEME_URL.test(url)) throw new Error("Enter an https URL that ends in .css.");
    if (themeSettings.store.themes.some((theme) => theme.url === url)) throw new Error("This theme is already added.");
    const css9 = await fetchCss(url);
    const name = css9.match(META_NAME)?.[1]?.trim() || decodeURIComponent(new URL(url).pathname.split("/").pop() ?? url).replace(/\.css$/i, "").replaceAll(/[-_]/g, " ");
    themeSettings.store.themes = [...themeSettings.store.themes, { id: uniqueId("theme"), name, url, css: css9, enabled: true }];
  }
  function saveLocalTheme(id, name, css9) {
    if (!name.trim()) throw new Error("Name is required.");
    if (!css9.trim()) throw new Error("CSS is required.");
    if (id) updateTheme(id, { name: name.trim(), css: css9 });
    else themeSettings.store.themes = [...themeSettings.store.themes, { id: uniqueId("theme"), name: name.trim(), css: css9, enabled: true }];
  }
  async function refreshOnline() {
    await Promise.all(themeSettings.store.themes.filter((theme) => theme.url && theme.enabled).map(async ({ id, url, name }) => {
      try {
        const css9 = await fetchCss(url ?? "");
        if (themeSettings.store.themes.find((theme) => theme.id === id)?.css !== css9) updateTheme(id, { css: css9 });
      } catch (e3) {
        logger6.warn(`Failed to refresh theme "${name}"`, e3);
      }
    }));
  }
  var themes_default = definePlugin({
    name: "Themes",
    description: "Applies Bloom++ themes and Quick CSS.",
    authors: ["Bloom contributors"],
    tags: [],
    icon: "spark",
    required: true,
    hidden: true,
    startAt: "Init" /* Init */,
    settings: themeSettings,
    styles: () => [
      ...themeSettings.store.themes.filter((theme) => theme.enabled).map((theme) => theme.css),
      themeSettings.store.quickCssEnabled ? themeSettings.store.quickCss : ""
    ].join("\n"),
    start() {
      void refreshOnline();
    }
  });

  var cl = classNameFactory("bloom-settings-");
  var REMOVE_CONFIRM_MS = 3e3;
  var cssArea = (value, label) => {
    const area = h4("textarea", { class: `bloom-input ${cl("css")}`, attrs: { "spellcheck": "false", "placeholder": "Paste your CSS here...", "aria-label": label } });
    area.value = value;
    return area;
  };
  var sectionHeader = (title, description) => h4("div", { class: cl("section-header") }, h4("div", { class: cl("field-label"), text: title }), h4("div", { class: cl("field-desc"), text: description }));
  function quickCssView() {
    const { quickCss, quickCssEnabled } = themeSettings.store;
    const area = cssArea(quickCss, "Quick CSS");
    area.disabled = !quickCssEnabled;
    area.addEventListener("input", () => {
      themeSettings.store.quickCss = area.value;
    });
    return h4(
      "div",
      { class: cl("section") },
      h4(
        "div",
        { class: cl("field", "field-inline") },
        sectionHeader("Quick CSS", "Your own CSS, applied on every page as you type."),
        switchControl(quickCssEnabled, (enabled) => {
          themeSettings.store.quickCssEnabled = enabled;
          area.disabled = !enabled;
        }, "Enable Quick CSS")
      ),
      area
    );
  }
  function themesView() {
    const view = h4("div", { class: cl("section") });
    let editing = null;
    const errorLine = () => h4("div", { class: cl("section-error"), attrs: { role: "alert" } });
    function onlineBlock() {
      const input = h4("input", { class: "bloom-input", attrs: { "type": "url", "placeholder": "https://raw.githubusercontent.com/...", "aria-label": "Theme URL" } });
      const error = errorLine();
      const add = button("Add", async () => {
        add.disabled = true;
        error.textContent = "";
        try {
          await addOnlineTheme(input.value.trim());
          render8();
        } catch (e3) {
          error.textContent = e3 instanceof Error ? e3.message : String(e3);
          add.disabled = false;
        }
      });
      return h4(
        "div",
        { class: cl("section-block") },
        sectionHeader("Online themes", "Load a theme from a .css URL. It is fetched again on every page load, so updates apply."),
        h4("div", { class: cl("section-row") }, input, add),
        error
      );
    }
    function localEditor() {
      const theme = editing === "new" ? null : editing;
      const name = h4("input", { class: "bloom-input", attrs: { "placeholder": "My theme", "aria-label": "Theme name" } });
      name.value = theme?.name ?? "";
      const area = cssArea(theme?.css ?? "", "Theme CSS");
      const error = errorLine();
      return h4(
        "div",
        { class: cl("section-block") },
        name,
        area,
        error,
        h4(
          "div",
          { class: cl("section-row") },
          button("Save", () => {
            try {
              saveLocalTheme(theme?.id ?? null, name.value, area.value);
              editing = null;
              render8();
            } catch (e3) {
              error.textContent = e3 instanceof Error ? e3.message : String(e3);
            }
          }),
          button("Cancel", () => {
            editing = null;
            render8();
          })
        )
      );
    }
    function localBlock() {
      return h4(
        "div",
        { class: cl("section-block") },
        h4(
          "div",
          { class: cl("field", "field-inline") },
          sectionHeader("Local themes", "CSS stored only on this device."),
          !editing && button("New local theme", () => {
            editing = "new";
            render8();
          })
        ),
        editing && localEditor()
      );
    }
    function themeRow(theme) {
      let armed2;
      const remove = iconButton("trash", "Remove", () => {
        if (armed2) {
          clearTimeout(armed2);
          removeTheme(theme.id);
          render8();
          return;
        }
        remove.setAttribute("aria-pressed", "true");
        remove.setAttribute(TIP, "Click again to remove");
        armed2 = setTimeout(() => {
          armed2 = void 0;
          remove.removeAttribute("aria-pressed");
          remove.setAttribute(TIP, "Remove");
        }, REMOVE_CONFIRM_MS);
      });
      return h4(
        "div",
        { class: cl("theme") },
        h4(
          "div",
          { class: cl("theme-text") },
          h4("div", { class: `${cl("card-name")} bloom-truncate`, text: theme.name }),
          h4("div", { class: `${cl("field-desc")} bloom-truncate`, text: theme.url ?? "Local" })
        ),
        theme.url ? iconButton("copy", "Copy URL", () => void copyToClipboard(theme.url ?? "")) : iconButton("edit", "Edit", () => {
          editing = theme;
          render8();
        }),
        remove,
        switchControl(theme.enabled, (enabled) => updateTheme(theme.id, { enabled }), `Enable ${theme.name}`)
      );
    }
    function render8() {
      const { themes } = themeSettings.store;
      view.replaceChildren(
        onlineBlock(),
        localBlock(),
        themes.length ? h4("div", { class: cl("themes") }, ...themes.map(themeRow)) : h4("div", { class: cl("empty"), text: "No themes yet." })
      );
    }
    render8();
    return view;
  }

  var logger7 = new Logger2("SettingsPanel");
  var cl2 = classNameFactory("bloom-settings-");
  var RECENT_WINDOW_MS = 7 * 24 * 60 * 60 * 1e3;
  var RESET_CONFIRM_MS = 3e3;
  var HINT = "Toggle features. Some need a reload. Click the sliders icon to configure.";
  var ISSUE_TEXT = isAppHost() ? "Paused: can't find its place on this page." : "Can't find its place on this page. It may need an update.";
  var TABS = [
    { id: "favorites", label: "Favorites" },
    { id: "recent", label: "Recent" },
    { id: "all", label: "All" },
    { id: "chat", label: "Chat" },
    { id: "ui", label: "UI" },
    { id: "privacy", label: "Privacy" },
    { id: "other", label: "Other" }
  ];
  var SECTIONS = [
    { id: "plugins", label: "Plugins" },
    { id: "themes", label: "Themes" },
    { id: "css", label: "Quick CSS" }
  ];
  var FILTERS = [
    { label: "All", value: "all" },
    { label: "Enabled", value: "enabled" },
    { label: "Disabled", value: "disabled" }
  ];
  var EMPTY = {
    favorites: "No favorites yet. Star a plugin to see it here.",
    recent: "No plugins updated in the last 7 days."
  };
  var TAGGED = /* @__PURE__ */ new Set(["chat", "ui", "privacy"]);
  var root = null;
  var section = "plugins";
  var tab = "all";
  var filter = "all";
  var query = "";
  var cleanup = [];
  var visiblePlugins = () => [...plugins.values()].filter((plugin) => !plugin.hidden);
  var isRecent = (plugin) => !!plugin.updatedAt && Date.now() - plugin.updatedAt < RECENT_WINDOW_MS;
  function inTab(plugin) {
    switch (tab) {
      case "favorites":
        return starredPlugins.has(plugin.name);
      case "recent":
        return isRecent(plugin);
      case "all":
        return true;
      case "other":
        return !plugin.tags.some((tag) => TAGGED.has(tag));
      case "chat":
      case "ui":
      case "privacy":
        return plugin.tags.includes(tab);
    }
  }
  function passesFilter(plugin) {
    switch (filter) {
      case "all":
        return true;
      case "enabled":
        return isPluginEnabled(plugin);
      case "disabled":
        return !isPluginEnabled(plugin);
    }
  }
  function matchesQuery(plugin) {
    const needle = query.trim().toLowerCase();
    return !needle || [plugin.name, plugin.description, ...plugin.tags].some((text) => text.toLowerCase().includes(needle));
  }
  function sortPlugins(list2) {
    const pinned2 = pinnedPlugins.list();
    const rank = (plugin) => pinned2.includes(plugin.name) ? pinned2.indexOf(plugin.name) : pinned2.length;
    if (tab === "recent") return list2.toSorted((a3, b3) => (b3.updatedAt ?? 0) - (a3.updatedAt ?? 0));
    return list2.toSorted((a3, b3) => rank(a3) - rank(b3) || a3.name.localeCompare(b3.name));
  }
  var definition = (plugin) => plugin.settings?.def ?? {};
  var hasVisibleSettings = (plugin) => Object.values(definition(plugin)).some((def) => def.type !== "custom" /* CUSTOM */);
  function settingControl(plugin, key, def) {
    const value = readSetting(plugin.name, key) ?? defaultValue(def);
    const write2 = (next) => {
      if (plugin.name === "Settings" && !keepEntry(key, next)) return false;
      writeSetting(plugin.name, key, next);
    };
    switch (def.type) {
      case "boolean" /* BOOLEAN */:
        return switchControl(value, write2, def.description ?? key);
      case "slider" /* SLIDER */:
        return slider(value, def.min, def.max, def.step ?? 1, def.unit ?? "", write2);
      case "select" /* SELECT */:
        return select(value, def.options, write2);
      case "string" /* STRING */:
        return textInput(value, write2, def.placeholder);
      case "number" /* NUMBER */:
        return textInput(String(value), (next) => write2(Number(next)), "", "number");
      case "component" /* COMPONENT */: {
        const host2 = h4("div", { class: cl2("component") });
        cleanup.push(def.render(host2));
        return host2;
      }
      case "custom" /* CUSTOM */:
        return null;
    }
  }
  var humanize = (key) => key.replaceAll(/([A-Z])/g, " $1").replace(/^./, (c3) => c3.toUpperCase());
  function openPluginSettings(plugin) {
    if (!root) return;
    const rows = Object.entries(definition(plugin)).filter(([, setting]) => setting.type !== "custom" /* CUSTOM */).map(([key, setting]) => {
      const control = settingControl(plugin, key, setting);
      const inline = setting.type === "boolean" /* BOOLEAN */;
      const label = setting.type !== "component" /* COMPONENT */ && h4("div", { class: cl2("field-label"), text: humanize(key) });
      const description = setting.description && h4("div", { class: cl2("field-desc"), text: setting.description });
      return h4(
        "div",
        { class: cl2("field", inline ? "field-inline" : "field-stacked") },
        (label || description) && h4("div", { class: cl2("field-text") }, label, description),
        control
      );
    });
    let armed2;
    const reset = button("Reset", () => {
      if (!armed2) {
        reset.textContent = "Click again to reset";
        armed2 = setTimeout(() => {
          armed2 = void 0;
          reset.textContent = "Reset";
        }, RESET_CONFIRM_MS);
        return;
      }
      clearTimeout(armed2);
      plugin.settings?.reset();
      closePluginSettings();
      openPluginSettings(plugin);
    }, "danger");
    const popup = h4(
      "div",
      { class: cl2("popup-backdrop"), on: { click: (event) => event.target === event.currentTarget && closePluginSettings() } },
      h4(
        "div",
        { class: cl2("popup"), attrs: { "role": "dialog", "aria-label": `${plugin.name} settings` } },
        h4(
          "div",
          { class: cl2("popup-header") },
          h4("div", { class: cl2("card-icon") }, icon(plugin.icon)),
          h4(
            "div",
            { class: cl2("popup-title") },
            h4("div", { class: cl2("card-name"), text: plugin.name }),
            h4("div", { class: cl2("popup-authors"), text: plugin.authors.join(", ") })
          ),
          iconButton("close", "Close", closePluginSettings)
        ),
        h4("p", { class: cl2("popup-desc"), text: plugin.description }),
        h4("div", { class: cl2("fields") }, ...rows),
        h4("div", { class: cl2("popup-footer") }, reset)
      )
    );
    root.querySelector(`.${cl2("modal")}`)?.append(popup);
  }
  function closePluginSettings() {
    for (const fn2 of cleanup) fn2();
    cleanup = [];
    root?.querySelector(`.${cl2("popup-backdrop")}`)?.remove();
  }
  function card(plugin) {
    const enabled = isPluginEnabled(plugin);
    const starred = starredPlugins.has(plugin.name);
    const pinned2 = pinnedPlugins.has(plugin.name);
    const locked2 = !!plugin.required;
    const issue = pluginIssue(plugin.name);
    return h4(
      "div",
      { class: [cl2("card", enabled ? "card-on" : "card-off"), locked2 ? cl2("card-required") : ""].filter(Boolean).join(" ") },
      h4(
        "div",
        { class: cl2("card-top") },
        h4("div", { class: cl2("card-icon") }, icon(plugin.icon)),
        h4(
          "div",
          { class: cl2("card-actions") },
          iconButton("star", starred ? "Unstar" : "Star", () => {
            starredPlugins.toggle(plugin.name);
            renderList();
          }, starred),
          locked2 ? null : iconButton("pin", pinned2 ? "Unpin" : "Pin to top", () => {
            pinnedPlugins.toggle(plugin.name);
            renderList();
          }, pinned2),
          locked2 ? h4("span", { class: cl2("required-mark"), attrs: { "aria-label": "Required", [TIP]: "This plugin is required for Bloom++ to work" } }, icon("alert")) : null,
          hasVisibleSettings(plugin) && iconButton("gear", "Settings", () => openPluginSettings(plugin)),
          switchControl(enabled, (next) => setPluginEnabled(plugin, next), locked2 ? `${plugin.name} is required` : `Enable ${plugin.name}`, locked2)
        )
      ),
      h4("div", { class: cl2("card-name") }, plugin.name, isNewPlugin(plugin.name) && h4("span", { class: cl2("new-badge"), text: "New" })),
      h4("div", { class: cl2("card-desc"), text: plugin.description, title: plugin.description }),
      issue && h4("div", { class: cl2("card-issue"), attrs: { [TIP]: `Missing: ${issue.join(", ")}` } }, icon("alert"), h4("span", { text: ISSUE_TEXT })),
      h4("div", { class: cl2("card-footer"), text: plugin.authors.join(", ") })
    );
  }
  function renderTabs() {
    const hasOther = visiblePlugins().some((plugin) => !plugin.tags.some((tag) => TAGGED.has(tag)));
    const nav = root?.querySelector(`.${cl2("tabs")}`);
    nav?.replaceChildren(...TABS.filter((item) => item.id !== "other" || hasOther).map((item) => h4("button", {
      class: cl2("tab"),
      text: item.label,
      attrs: { "type": "button", "role": "tab", "aria-selected": String(item.id === tab) },
      on: {
        click: () => {
          tab = item.id;
          renderTabs();
          renderList();
        }
      }
    })));
  }
  function renderList() {
    if (!root) return;
    const scoped3 = visiblePlugins().filter(inTab);
    const search2 = root.querySelector(`.${cl2("search")} input`);
    if (search2) search2.placeholder = `Search ${pluralize(scoped3.length, "plugin")}...`;
    const matched = sortPlugins(scoped3.filter((plugin) => matchesQuery(plugin) && passesFilter(plugin)));
    const separate = tab === "all";
    const optional = separate ? matched.filter((plugin) => !plugin.required) : matched;
    const required = separate ? matched.filter((plugin) => plugin.required) : [];
    const nodes = [
      ...optional.map(card),
      ...required.length ? [h4("div", { class: cl2("required-break"), attrs: { "role": "separator" } }), ...required.map(card)] : []
    ];
    const empty = query.trim() ? "No plugins match your search." : EMPTY[tab] ?? "No plugins available.";
    const grid = root.querySelector(`.${cl2("grid")}`);
    grid?.replaceChildren(...nodes.length ? nodes : [h4("div", { class: cl2("empty"), text: empty })]);
  }
  function onEscape(event) {
    if (event.key !== "Escape") return;
    event.preventDefault();
    event.stopPropagation();
    if (root?.querySelector(`.${cl2("popup-backdrop")}`)) closePluginSettings();
    else closePanel();
  }
  var unsubscribeState;
  var controller;
  function renderSection() {
    const body = root?.querySelector(`.${cl2("body")}`);
    if (!root || !body) return;
    for (const item of root.querySelectorAll(`.${cl2("nav-item")}`)) item.setAttribute("aria-selected", String(item.getAttribute("data-section") === section));
    closePluginSettings();
    if (section === "themes") {
      body.replaceChildren(themesView());
      return;
    }
    if (section === "css") {
      body.replaceChildren(quickCssView());
      return;
    }
    const search2 = h4("input", { class: "bloom-input", attrs: { "type": "search", "aria-label": "Search plugins" } });
    search2.value = query;
    search2.addEventListener("input", () => {
      query = search2.value;
      renderList();
    });
    body.replaceChildren(
      h4("div", { class: cl2("tabs"), attrs: { role: "tablist" } }),
      h4(
        "div",
        { class: cl2("toolbar") },
        h4("label", { class: cl2("search") }, icon("search"), search2),
        select(filter, FILTERS, (value) => {
          filter = value;
          renderList();
        })
      ),
      h4("div", { class: cl2("grid") })
    );
    renderTabs();
    renderList();
    search2.focus();
  }
  function openPanel(target2, pluginName) {
    if (target2) section = target2;
    if (root) {
      renderSection();
      promoteOverlay(root);
    } else mountPanel();
    const plugin = pluginName && plugins.get(pluginName);
    if (plugin) openPluginSettings(plugin);
  }
  function mountPanel() {
    root = h4(
      "div",
      { class: `bloom-root ${cl2("backdrop")}`, attrs: { "data-bloom": "settings" }, on: { click: (event) => event.target === event.currentTarget && closePanel() } },
      h4(
        "div",
        { class: cl2("modal"), attrs: { "role": "dialog", "aria-modal": "true", "aria-label": "Bloom++ settings" } },
        h4(
          "div",
          { class: cl2("header") },
          h4("div", { class: cl2("logo") }, icon("bloom")),
          h4("h2", { class: cl2("title"), text: "Bloom++" }),
          h4("span", { class: cl2("hint"), attrs: { "aria-label": HINT, "tabindex": "0", [TIP]: HINT } }, icon("info")),
          h4("div", { class: cl2("nav"), attrs: { role: "tablist" } }, ...SECTIONS.map((item) => h4("button", {
            class: cl2("nav-item"),
            text: item.label,
            attrs: { "type": "button", "role": "tab", "data-section": item.id },
            on: {
              click: () => {
                section = item.id;
                renderSection();
              }
            }
          }))),
          h4("span", { class: cl2("version"), text: `v${bloomVersion()}` }),
          iconButton("close", "Close", closePanel)
        ),
        h4("div", { class: cl2("body") })
      )
    );
    root.addEventListener("keydown", (event) => event.stopPropagation());
    controller = new AbortController();
    document.addEventListener("keydown", onEscape, { capture: true, signal: controller.signal });
    mountOverlay(root);
    renderSection();
    unsubscribeState = onPluginStateChange(renderList);
    logger7.debug("Opened");
  }
  function closePanel() {
    closePluginSettings();
    controller?.abort();
    unsubscribeState?.();
    root?.remove();
    root = null;
  }
  var togglePanel = () => root ? closePanel() : openPanel();
  var isPanelOpen = () => !!root;

  var PLUGIN_UPDATED_AT = {
    "BetterNavigator": 1796126094e3,
    "BetterQuotes": 1796126094e3,
    "ChatStateFavicons": 1795964484e3,
    "Cleaner": 1795964484e3,
    "CompleteToast": 1796224949e3,
    "ComposerOpacity": 1797227702e3,
    "Continue": 1795964484e3,
    "CustomSidebarIdentity": 1795964484e3,
    "GreetingCustomizer": 1795964484e3,
    "InputHistory": 1796126094e3,
    "MessageTimestamps": 1796142879e3,
    "NoDictation": 1795964484e3,
    "NoHomeSuggestions": 1797233031e3,
    "NoShareLink": 1795964484e3,
    "NoSidebarIdentity": 1795964484e3,
    "NoSidebarNewChat": 1795964484e3,
    "PromptQueue": 1795964484e3,
    "RecentTopics": 1796224949e3,
    "ResponseNotification": 1795964484e3,
    "Settings": 1797234234e3,
    "SidebarIdentityOpacity": 1797227702e3,
    "SidebarOpacity": 1796126094e3,
    "StarChats": 1795964484e3,
    "StreamerMode": 1795964484e3,
    "TemporaryChat": 1795964484e3,
    "Themes": 1795964484e3,
    "UserQuotes": 1796126094e3,
    "WiderChat": 1796126094e3
  };

  function hookDefinePlugin() {
    definePlugin.adapt = adaptBloomPlugin;
  }
  function convertSetting(U3, def) {
    const base = { description: def.description };
    switch (def.type) {
      case "boolean" /* BOOLEAN */:
        return { ...base, type: U3.OptionType.BOOLEAN, default: def.default };
      case "string" /* STRING */:
        return { ...base, type: U3.OptionType.STRING, default: def.default, placeholder: def.placeholder };
      case "number" /* NUMBER */:
        return { ...base, type: U3.OptionType.NUMBER, default: def.default, min: def.min, max: def.max };
      case "slider" /* SLIDER */:
        return { ...base, type: U3.OptionType.SLIDER, default: def.default, min: def.min, max: def.max, step: def.step, units: def.unit };
      case "select" /* SELECT */:
        return {
          ...base,
          type: U3.OptionType.SELECT,
          options: def.options.map((option) => ({ ...option, default: option.value === def.default }))
        };
      case "custom" /* CUSTOM */:
        return { ...base, type: U3.OptionType.CUSTOM, default: def.default };
      case "component" /* COMPONENT */:
        return { ...base, type: U3.OptionType.CUSTOM };
      default:
        return null;
    }
  }
  function convertSettings(U3, plugin) {
    const schema = plugin.settings?.def;
    if (!schema || typeof U3.definePluginSettings !== "function" || !U3.OptionType) return plugin.settings;
    const def = {};
    for (const [key, setting] of Object.entries(schema)) {
      const converted = convertSetting(U3, setting);
      if (converted) def[key] = converted;
    }
    const settings28 = U3.definePluginSettings(def);
    settings28.pluginName = usppNameOf(plugin.name);
    return settings28;
  }
  function applyPluginStyle(U3, plugin, styleId2) {
    const css9 = typeof plugin.styles === "function" ? plugin.styles() : plugin.styles;
    if (css9) U3.registerStyle?.(styleId2, css9);
    else U3.unregisterStyle?.(styleId2);
  }
  function adaptBloomPlugin(U3, plugin) {
    bindApi(U3);
    hookDefinePlugin();
    if (PLUGIN_UPDATED_AT[plugin.name]) plugin.updatedAt = PLUGIN_UPDATED_AT[plugin.name];
    registerPlugins([plugin]);
    if (typeof U3.definePlugin !== "function") return plugin;
    const name = usppNameOf(plugin.name);
    const styleId2 = plugin.styles ? `plugin-${plugin.name}` : void 0;
    if (styleId2) applyPluginStyle(U3, plugin, styleId2);
    const startAt = plugin.startAt === "Init" /* Init */ ? U3.StartAt.Init : plugin.startAt === "DOMContentLoaded" /* DOMContentLoaded */ ? U3.StartAt.DOMContentLoaded : U3.StartAt.SiteReady;
    return U3.definePlugin({
      name,
      description: plugin.description,
      authors: plugin.authors,
      tags: plugin.tags,
      enabledByDefault: plugin.enabledByDefault,
      required: plugin.required,
      hidden: plugin.hidden,
      startAt,
      settings: convertSettings(U3, plugin),
      updatedAt: plugin.updatedAt,
      managedStyle: styleId2,
      bloomName: plugin.name,
      onSettingsChange: () => {
        if (styleId2) applyPluginStyle(U3, plugin, styleId2);
        plugin.onSettingsChange?.("");
      },
      start() {
        if (styleId2) applyPluginStyle(U3, plugin, styleId2);
        plugin.start?.();
      },
      stop() {
        plugin.stop?.();
      }
    });
  }

  var network_exports = {};
  __export(network_exports, {
    activeGenerateCount: () => activeGenerateCount,
    conversationData: () => conversationData,
    harvestSettled: () => harvestSettled,
    installNetworkObservers: () => installNetworkObservers,
    installNetworkTap: () => installNetworkTap,
    network: () => network,
    parseConversation: () => parseConversation
  });

  var logger8 = new Logger2("Events");
  function createEmitter() {
    const listeners13 = /* @__PURE__ */ new Map();
    return {
      on(type, listener) {
        let set = listeners13.get(type);
        if (!set) listeners13.set(type, set = /* @__PURE__ */ new Set());
        set.add(listener);
        return () => void set.delete(listener);
      },
      emit(type, payload) {
        for (const listener of listeners13.get(type) ?? []) {
          try {
            listener(payload);
          } catch (e3) {
            logger8.error(`Listener for ${String(type)} failed`, e3);
          }
        }
      }
    };
  }

  var logger9 = new Logger2("Network");
  var GENERATE_PATH = /^\/backend-api\/(?:f\/)?conversation(?:\/resume)?\/?$/;
  var HTTP_NOT_FOUND = 404;
  var CONVERSATION_PATH = /^\/backend-api\/conversations?\/([0-9a-f]{8}-[0-9a-f-]{20,})\/?$/i;
  var SECONDS_TO_MS = 1e3;
  var HANDOFF_EVENTS = /* @__PURE__ */ new Set(["stream_handoff", "resume_sse_endpoint", "subscribe_ws_topic"]);
  var network = createEmitter();
  var conversations = /* @__PURE__ */ new Map();
  var activeStreams = /* @__PURE__ */ new Map();
  var nextRequestId = 1;
  var conversationData = (id) => id ? conversations.get(id) ?? null : null;
  var harvestSettled = (id) => id != null;
  var activeGenerateCount = () => activeStreams.size;
  function conversationEntry(id) {
    let entry2 = conversations.get(id);
    if (!entry2) conversations.set(id, entry2 = { id, title: null, chain: [], times: /* @__PURE__ */ new Map() });
    return entry2;
  }
  var isChatRole = (role) => role === "user" || role === "assistant";
  function toChainMessage(raw2) {
    const role = raw2.author?.role;
    if (!raw2.id || !isChatRole(role) || raw2.metadata?.is_visually_hidden_from_conversation) return null;
    const type = raw2.content?.content_type;
    if (type !== "text" && type !== "multimodal_text") return null;
    const parts = raw2.content?.parts ?? [];
    const text = parts.filter((part) => typeof part === "string").join("\n").trim();
    const imageCount = parts.filter((part) => isRecord(part) && part.content_type === "image_asset_pointer").length;
    const attachments = raw2.metadata?.attachments;
    const hasFiles = Array.isArray(attachments) && attachments.length > 0;
    if (!text && !imageCount && !hasFiles) return null;
    return { id: raw2.id, role, createTime: raw2.create_time ? raw2.create_time * SECONDS_TO_MS : null, text, hasFiles, imageCount };
  }
  var visibleChain = (chain) => chain.filter((message, index) => message.role === "user" || chain[index + 1]?.role !== "assistant");
  var timesOf = (messages2) => messages2.map((message) => message.createTime).filter((time2) => time2 != null);
  function windowIsOlder(incoming, existing) {
    const incomingTimes = timesOf(incoming);
    const existingTimes = timesOf(existing);
    if (!incomingTimes.length || !existingTimes.length) return false;
    return Math.max(...incomingTimes) < Math.min(...existingTimes);
  }
  function sortByTime(messages2) {
    const known2 = timesOf(messages2);
    if (known2.length < 2) return messages2;
    const [earliest] = known2;
    let last3 = earliest - messages2.length;
    const stamped = messages2.map((message, index) => {
      if (message.createTime != null) last3 = message.createTime;
      return { message, index, time: message.createTime ?? last3 };
    });
    return stamped.toSorted((a3, b3) => a3.time - b3.time || a3.index - b3.index).map((item) => item.message);
  }
  function parseWindow(entry2, items2) {
    const raws = items2.filter(isRecord).map((item) => isRecord(item.message) ? item.message : item);
    for (const raw2 of raws) if (raw2.id && raw2.create_time) entry2.times.set(raw2.id, raw2.create_time * SECONDS_TO_MS);
    const chain = raws.map(toChainMessage).filter((message) => message != null);
    const ids = new Set(chain.map((message) => message.id));
    const rest = entry2.chain.filter((message) => !ids.has(message.id));
    const merged = windowIsOlder(chain, rest) ? [...chain, ...rest] : [...rest, ...chain];
    entry2.chain = visibleChain(sortByTime(merged));
    return entry2;
  }
  function parseConversation(id, json) {
    if (!isRecord(json) || !(isRecord(json.mapping) || Array.isArray(json.messages))) return null;
    const entry2 = conversationEntry(id);
    if (typeof json.title === "string" && json.title) entry2.title = json.title;
    if (Array.isArray(json.messages)) return parseWindow(entry2, json.messages);
    const mapping = json.mapping;
    for (const node of Object.values(mapping)) {
      const time2 = node.message?.create_time;
      if (node.message?.id && time2) entry2.times.set(node.message.id, time2 * SECONDS_TO_MS);
    }
    const chain = [];
    const seen2 = /* @__PURE__ */ new Set();
    let cursor = typeof json.current_node === "string" ? json.current_node : null;
    while (cursor && !seen2.has(cursor) && mapping[cursor]) {
      seen2.add(cursor);
      const raw2 = mapping[cursor].message;
      const message = raw2 ? toChainMessage(raw2) : null;
      if (message) chain.push(message);
      cursor = mapping[cursor].parent ?? null;
    }
    if (chain.length) entry2.chain = visibleChain(chain.toReversed());
    return entry2;
  }
  function urlOf(input) {
    try {
      return new URL(input instanceof Request ? input.url : String(input), location.origin);
    } catch {
      return null;
    }
  }
  var stringOf = (value) => typeof value === "string" ? value : null;
  function generateRequest(init) {
    const body = typeof init?.body === "string" ? parseJson(init.body) : null;
    if (!isRecord(body)) return { conversationId: null, parentId: null, userId: null };
    const [first] = Array.isArray(body.messages) ? body.messages : [];
    return { conversationId: stringOf(body.conversation_id), parentId: stringOf(body.parent_message_id), userId: isRecord(first) ? stringOf(first.id) : null };
  }
  function handleEvent(data, state3) {
    if (!isRecord(data)) return;
    if (typeof data.type === "string" && HANDOFF_EVENTS.has(data.type)) state3.handoff = true;
    const payload = isRecord(data.v) && (data.v.message || data.v.conversation_id) ? data.v : data;
    if (typeof payload.conversation_id === "string") state3.conversationId = payload.conversation_id;
    if (data.error || payload.error || data.type === "error") state3.error = true;
    if (data.type === "title_generation" && typeof data.title === "string" && typeof data.conversation_id === "string") {
      conversationEntry(data.conversation_id).title = data.title;
      network.emit("conversation", conversationEntry(data.conversation_id));
    }
    const message = payload.message;
    if (message?.id && message.create_time && isChatRole(message.author?.role)) {
      const time2 = message.create_time * SECONDS_TO_MS;
      if (state3.conversationId) conversationEntry(state3.conversationId).times.set(message.id, time2);
      network.emit("message-time", { conversationId: state3.conversationId, messageId: message.id, time: time2 });
    }
  }
  async function readStream(response, state3) {
    const reader = response.body?.getReader();
    if (!reader) return;
    const decoder = new TextDecoder();
    let buffer = "";
    for (; ; ) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";
      for (const line of lines) {
        if (!line.startsWith("data:")) continue;
        const text = line.slice(5).trim();
        if (text && text !== "[DONE]") handleEvent(parseJson(text), state3);
      }
    }
  }
  async function observeGenerate(requestId, request2, pending3) {
    const { conversationId } = request2;
    const state3 = { conversationId, error: false, handoff: false };
    activeStreams.set(requestId, conversationId);
    network.emit("generate-start", { requestId, ...request2 });
    try {
      const response = await pending3;
      if (!response.ok) state3.error = true;
      else if (response.headers.get("content-type")?.includes("event-stream")) await readStream(response.clone(), state3);
    } catch (e3) {
      const aborted = e3 instanceof DOMException && e3.name === "AbortError";
      state3.handoff ||= aborted;
      state3.error ||= !aborted;
    } finally {
      activeStreams.delete(requestId);
      network.emit("generate-end", { requestId, ...state3 });
    }
  }
  async function observeConversation(id, pending3) {
    try {
      const response = await pending3;
      if (response.status === HTTP_NOT_FOUND) network.emit("conversation-missing", { id });
      if (!response.ok) return;
      const data = parseConversation(id, await response.clone().json());
      if (data) network.emit("conversation", data);
    } catch (e3) {
      logger9.debug("Conversation read skipped", e3);
    }
  }
  function observe(input, init, pending3) {
    const url = urlOf(input);
    if (!url || url.origin !== location.origin) return;
    const method = (init?.method ?? (input instanceof Request ? input.method : "GET")).toUpperCase();
    if (method === "POST" && GENERATE_PATH.test(url.pathname)) {
      void observeGenerate(nextRequestId++, generateRequest(init), pending3);
      return;
    }
    const id = method === "GET" && url.pathname.match(CONVERSATION_PATH)?.[1];
    if (id) void observeConversation(id, pending3);
  }
  var installed = false;
  var requestKey = (url, method) => `${method} ${url}`;
  function installNetworkTap() {
    if (installed) return;
    installed = true;
    const original = pageWindow.fetch;
    const tapped = function(input, init) {
      const pending3 = original.call(this ?? pageWindow, input, init);
      try {
        observe(input, init, pending3);
      } catch (e3) {
        logger9.error("Fetch tap failed", e3);
      }
      return pending3;
    };
    pageWindow.fetch = typeof exportFunction === "function" ? exportFunction(tapped, pageWindow) : tapped;
  }
  function installNetworkObservers(U3) {
    if (installed) return;
    installed = true;
    const pending3 = /* @__PURE__ */ new Map();
    U3.onRequest((url, method) => {
      try {
        const parsed = new URL(url, location.href);
        if (parsed.origin !== location.origin) return false;
        const verb = method.toUpperCase();
        return verb === "POST" && GENERATE_PATH.test(parsed.pathname) || verb === "GET" && CONVERSATION_PATH.test(parsed.pathname);
      } catch {
        return false;
      }
    }, (req) => {
      try {
        let resolve;
        let reject;
        const promise = new Promise((ok, err) => {
          resolve = ok;
          reject = err;
        });
        pending3.set(requestKey(req.url, req.method), { resolve, reject });
        observe(req.input ?? req.url, req.init, promise);
      } catch (e3) {
        logger9.error("Fetch tap failed", e3);
      }
    });
    U3.onResponse((url, method) => pending3.has(requestKey(url, method)), (res) => {
      const entry2 = pending3.get(requestKey(res.url, res.method));
      if (!entry2) return;
      pending3.delete(requestKey(res.url, res.method));
      try {
        entry2.resolve(res.clone());
      } catch (e3) {
        entry2.reject(e3);
      }
    });
  }

  var chatgpt_default = (U3) => {
    bindApi(U3);
    hookDefinePlugin();
    bridgeSettingsStore();
    if (typeof document !== "undefined" && typeof U3.onRequest === "function") {
      try {
        installNetworkObservers(U3);
      } catch {
      }
    }
    return U3.defineSite({
      id: "chatgpt",
      name: "ChatGPT",
      matches: [
        "*://chatgpt.com/*",
        "*://*.chatgpt.com/*",
        "*://chat.openai.com/*"
      ],
      ready: () => {
        try {
          return isHostReady3();
        } catch {
          return false;
        }
      },
      readyTimeout: 8e3,
      styleHost: "adopted",
      network: true,
      theme: () => {
        try {
          if (document.documentElement.classList.contains("dark")) return "dark";
          if (document.documentElement.getAttribute("data-theme") === "dark") return "dark";
          if (window.matchMedia?.("(prefers-color-scheme: dark)").matches) return "dark";
        } catch {
        }
        return "light";
      },
      settingsHost: {
        open() {
          try {
            if (!isPanelOpen()) togglePanel();
            return true;
          } catch {
            return false;
          }
        },
        isOpen() {
          try {
            return isPanelOpen();
          } catch {
            return false;
          }
        }
      },
      start() {
        getU();
      }
    });
  };

  var base_css_default = '/*\n * Bloom++, a modification for chatgpt.com\n * Copyright (c) 2026 Bloom contributors\n * SPDX-License-Identifier: GPL-3.0-or-later\n */\n\nhtml {\n    --bloom-fg: var(--color-text-primary, var(--text-primary, var(--app-color-text-foreground, #0d0d0d)));\n    --bloom-fg-2: var(--color-text-secondary, var(--text-secondary, var(--app-color-text-foreground-secondary, #5d5d5d)));\n    --bloom-fg-3: var(--color-text-tertiary, var(--text-tertiary, var(--app-color-text-foreground-tertiary, #8f8f8f)));\n    --bloom-border: var(--color-token-border-default, var(--border-medium, #0000001a));\n    --bloom-border-light: var(--color-token-border-light, var(--border-light, #0000000d));\n    --bloom-hover: var(--color-token-list-hover-background, var(--color-background-primary-soft-hover, var(--app-color-background-button-secondary-hover, #0000000d)));\n    --bloom-accent: var(--color-chart-blue, #3a83f7);\n    --bloom-surface: #fff;\n    --bloom-surface-2: #f3f3f3;\n    --bloom-input: #fafafa;\n    --bloom-card: #fff;\n    --bloom-shadow: 0 1rem 3rem #00000026, 0 0 0 1px #0000000d;\n    --bloom-danger: #ef4444;\n    --bloom-z-chrome: 30;\n    --bloom-z-tray: 50;\n    --bloom-z-float: 80;\n    --bloom-z-overlay: 2147483000;\n    --bloom-z-tooltip: 2147483647;\n}\n\n:is(.dark, [data-theme="dark"]) {\n    --bloom-fg: var(--color-text-primary, var(--text-primary, var(--app-color-text-foreground, #ededed)));\n    --bloom-fg-2: var(--color-text-secondary, var(--text-secondary, var(--app-color-text-foreground-secondary, #cdcdcd)));\n    --bloom-fg-3: var(--color-text-tertiary, var(--text-tertiary, var(--app-color-text-foreground-tertiary, #afafaf)));\n    --bloom-border: var(--color-token-border-default, var(--border-medium, #ffffff26));\n    --bloom-border-light: var(--color-token-border-light, var(--border-light, #ffffff0d));\n    --bloom-hover: var(--color-token-list-hover-background, var(--color-background-primary-soft-hover, var(--app-color-background-button-secondary-hover, #ffffff1a)));\n    --bloom-surface: #2a2a2a;\n    --bloom-surface-2: #212121;\n    --bloom-input: #2f2f2f;\n    --bloom-card: #ffffff0d;\n    --bloom-shadow: 0 1rem 3rem #00000080, 0 0 0 1px #ffffff1a;\n}\n\n:where(.bloom-root, .bloom-root *, .bloom-root ::before, .bloom-root ::after) {\n    box-sizing: border-box;\n    margin: 0;\n    padding: 0;\n    border: 0 solid;\n}\n\n:where(.bloom-root) {\n    color: var(--bloom-fg);\n    font-family: inherit;\n    font-size: 0.875rem;\n    line-height: 1.4;\n}\n\n:where(.bloom-root :is(button, input, select, textarea)) {\n    font: inherit;\n    color: inherit;\n}\n\n:where(.bloom-root :is(button, input:not([type="range"]), select, textarea)) {\n    background-color: transparent;\n}\n\n:where(.bloom-root :is(button, select, [role="button"])) {\n    cursor: pointer;\n}\n\n:where(.bloom-root svg) {\n    display: block;\n    flex-shrink: 0;\n}\n\n:where(.bloom-root [hidden]) {\n    display: none;\n}\n\n/* Reset UA popover placement (inset/width/height/margin) and UA chrome so\n * full-viewport backdrops and chrome-less hosts (notice stack) stay clean.\n * Keep this reset. Any bloom-root popover that needs its own surface must\n * beat these padding/border/color/background declarations, e.g.\n * .bloom-root[popover].bloom-tooltip. */\n.bloom-root[popover] {\n    inset: auto;\n    width: auto;\n    height: auto;\n    margin: 0;\n    padding: 0;\n    overflow: visible;\n    border: none;\n    color: inherit;\n    background-color: transparent;\n}\n\n/* Full-viewport backdrops: beat the popover reset (same specificity as plugin\n * inset:0 rules, and Bloom base can land after those sheets). */\n.bloom-root[popover].bloom-settings-backdrop,\n.bloom-root[popover].bloom-history-backdrop,\n.bloom-root[popover].bloom-recent-backdrop,\n.bloom-root[popover][data-bloom="star-list"] {\n    inset: 0;\n    width: auto;\n    height: auto;\n}\n\nhtml:has([data-bloom="settings"], [data-bloom="recent"], [data-bloom="history-dialog"], [data-bloom="star-list"], .bloom-nav-open, [data-bloom="menu-flyout"]) [popover][class*="panel-resizer"],\nhtml:has([data-bloom="settings"], [data-bloom="recent"], [data-bloom="history-dialog"], [data-bloom="star-list"], .bloom-nav-open, [data-bloom="menu-flyout"]) [popover][class*="panel-resizer"] *,\nhtml:has([data-bloom="settings"], [data-bloom="recent"], [data-bloom="history-dialog"], [data-bloom="star-list"], .bloom-nav-open, [data-bloom="menu-flyout"]) [popover][class*="panel-resizer"]::after,\nhtml:has([data-bloom="settings"], [data-bloom="recent"], [data-bloom="history-dialog"], [data-bloom="star-list"], .bloom-nav-open, [data-bloom="menu-flyout"]) [popover][class*="panel-resizer"] *::after {\n    pointer-events: none;\n}\n\nhtml:has([data-bloom="settings"], [data-bloom="recent"], [data-bloom="history-dialog"], [data-bloom="star-list"], .bloom-nav-open, [data-bloom="menu-flyout"]) [popover][class*="panel-resizer"] {\n    visibility: hidden;\n}\n\n.bloom-icon {\n    width: 1rem;\n    height: 1rem;\n}\n\nbutton.bloom-switch {\n    position: relative;\n    display: inline-flex;\n    flex-shrink: 0;\n    align-items: center;\n    width: 2rem;\n    height: 1.25rem;\n    border-radius: 9999px;\n    background-color: color-mix(in srgb, var(--bloom-fg) 22%, var(--bloom-card));\n    transition: background-color 0.15s ease-out;\n}\n\nbutton.bloom-switch[aria-checked="true"] {\n    background-color: var(--bloom-accent);\n}\n\nbutton.bloom-switch[aria-disabled="true"] {\n    cursor: default;\n}\n\n.bloom-switch:focus-visible,\n.bloom-button:focus-visible,\n.bloom-icon-button:focus-visible {\n    outline: 2px solid var(--bloom-accent);\n    outline-offset: 1px;\n}\n\nbutton.bloom-switch::after {\n    content: "";\n    width: 1rem;\n    height: 1rem;\n    border-radius: 9999px;\n    background: #fff;\n    box-shadow: 0 1px 2px #00000029;\n    transform: translateX(0.125rem);\n    transition: transform 0.15s ease-out;\n}\n\nbutton.bloom-switch[aria-checked="true"]::after {\n    transform: translateX(0.875rem);\n}\n\n.bloom-button {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    gap: 0.375rem;\n    min-height: 2rem;\n    padding: 0 0.75rem;\n    border: 1px solid var(--bloom-border);\n    border-radius: 9999px;\n    font-weight: 500;\n    white-space: nowrap;\n}\n\n.bloom-button:hover {\n    background-color: var(--bloom-hover);\n}\n\n.bloom-button:disabled {\n    opacity: 0.5;\n    cursor: default;\n}\n\n.bloom-button-danger {\n    border-color: color-mix(in srgb, var(--bloom-danger) 50%, transparent);\n    color: var(--bloom-danger);\n}\n\n.bloom-icon-button {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    width: 1.75rem;\n    height: 1.75rem;\n    border-radius: 0.5rem;\n    color: var(--bloom-fg-2);\n}\n\n.bloom-icon-button:hover {\n    background-color: var(--bloom-hover);\n    color: var(--bloom-fg);\n}\n\n.bloom-icon-button[aria-pressed="true"] {\n    color: var(--bloom-accent);\n}\n\n.bloom-input,\n.bloom-select {\n    width: 100%;\n    min-height: 2.25rem;\n    padding: 0.375rem 0.75rem;\n    border: 1px solid var(--bloom-border);\n    border-radius: 0.625rem;\n    background-color: var(--bloom-input);\n}\n\n.bloom-input:focus,\n.bloom-select:focus {\n    outline: none;\n    border-color: var(--bloom-accent);\n}\n\n.bloom-select {\n    appearance: auto;\n}\n\n.bloom-select option {\n    background-color: var(--bloom-surface);\n    color: var(--bloom-fg);\n}\n\n.bloom-slider {\n    display: flex;\n    align-items: center;\n    gap: 0.75rem;\n}\n\n.bloom-slider input[type="range"] {\n    flex: 1;\n    appearance: auto;\n    accent-color: var(--bloom-accent);\n}\n\n.bloom-slider output {\n    min-width: 3rem;\n    color: var(--bloom-fg-2);\n    font-variant-numeric: tabular-nums;\n    text-align: right;\n}\n\n.bloom-tooltip,\n.bloom-root[popover].bloom-tooltip {\n    position: fixed;\n    z-index: var(--bloom-z-tooltip);\n    max-width: 18rem;\n    padding: 0.375rem 0.625rem;\n    border-radius: 0.5rem;\n    background: var(--bloom-fg);\n    color: var(--bloom-surface);\n    font-size: 0.75rem;\n    pointer-events: none;\n    animation: bloom-fade-in 0.1s ease-out;\n}\n\n.bloom-tooltip[data-side],\n.bloom-root[popover].bloom-tooltip[data-side] {\n    padding: var(--tooltip-padding-block, 5px) var(--tooltip-padding-inline, 12px);\n    border: 1px solid var(--tooltip-border-color, rgb(255 255 255 / 5%));\n    border-radius: var(--tooltip-border-radius, 16px);\n    background: var(--tooltip-background-color, #3c3c3c);\n    box-shadow: var(--tooltip-box-shadow, rgb(15 23 42 / 20%) 0 8px 18px 0);\n    color: var(--tooltip-text-color, #dfdfdf);\n    font-size: var(--tooltip-font-size, 13px);\n    font-weight: var(--tooltip-font-weight, 430);\n    letter-spacing: var(--tooltip-letter-spacing, -0.15px);\n    line-height: var(--tooltip-line-height, 18px);\n    font-family: var(--font-sans, -apple-system, "system-ui", "Segoe UI", sans-serif);\n    overflow: clip;\n    overflow-wrap: break-word;\n    text-align: center;\n    white-space: normal;\n    zoom: var(--codex-window-zoom, 1);\n    animation-name: bloom-tip-in;\n}\n\n@keyframes bloom-tip-in {\n    from {\n        opacity: 0;\n    }\n}\n\n.bloom-muted {\n    color: var(--bloom-fg-2);\n}\n\n.bloom-truncate {\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n}\n\n@keyframes bloom-fade-in {\n    from {\n        opacity: 0;\n        transform: translateY(0.25rem);\n    }\n}\n\n[data-bloom-greeting][data-bloom-text] {\n    display: block !important;\n    text-align: center;\n}\n\n[data-bloom-text] > * {\n    display: none !important;\n}\n\n[data-bloom-text]::before {\n    content: var(--bloom-text);\n    font: inherit;\n    letter-spacing: inherit;\n    white-space: pre-wrap;\n    word-spacing: normal;\n}\n';

  var generation_exports = {};
  __export(generation_exports, {
    generation: () => generation,
    generationState: () => generationState,
    startGeneration: () => startGeneration
  });

  var composer_exports = {};
  __export(composer_exports, {
    caretLine: () => caretLine,
    composerForm: () => composerForm,
    composerInput: () => composerInput,
    isComposerInput: () => isComposerInput,
    isStopVisible: () => isStopVisible,
    readDraft: () => readDraft,
    sendButton: () => sendButton,
    stopButton: () => stopButton,
    submitComposer: () => submitComposer,
    writeDraft: () => writeDraft
  });

  function visitShadows(root4, visit2) {
    const nodes = root4 instanceof Element ? [root4, ...root4.querySelectorAll("*")] : [...root4.querySelectorAll("*")];
    for (const node of nodes) {
      const shadow2 = node.shadowRoot;
      if (!shadow2) continue;
      visit2(shadow2);
      visitShadows(shadow2, visit2);
    }
  }
  function queryAll(selector, root4 = document) {
    const out = [...root4.querySelectorAll(selector)];
    visitShadows(root4, (shadow2) => out.push(...shadow2.querySelectorAll(selector)));
    return out;
  }
  var queryVisible = (selector, root4 = document) => queryAll(selector, root4).find(isVisible) ?? null;

  var ZERO_WIDTH = /[​-‍﻿]/g;
  var composerInput = () => queryVisible(Sel.composerInput);
  var isComposerInput = (el) => el instanceof HTMLElement && el.matches(Sel.composerInput);
  var composerForm = (input = composerInput()) => input?.closest("form") ?? input?.closest(Sel.composer) ?? queryVisible(Sel.composer);
  function readDraft(input = composerInput()) {
    if (!input) return "";
    if (input instanceof HTMLTextAreaElement) return input.value.replace(ZERO_WIDTH, "").trim();
    const clone3 = input.cloneNode(true);
    for (const chip of clone3.querySelectorAll('[contenteditable="false"], button')) chip.remove();
    const paragraphs = [...clone3.querySelectorAll("p")].map((p3) => p3.textContent ?? "").join("\n");
    return (paragraphs.trim() ? paragraphs : clone3.textContent ?? "").replace(ZERO_WIDTH, "").trim();
  }
  var textareaValueSetter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")?.set;
  function emitInsert(input, text) {
    const type = text ? "insertText" : "deleteContentBackward";
    input.dispatchEvent(new InputEvent("beforeinput", { bubbles: true, cancelable: true, inputType: type, data: text || null }));
    input.dispatchEvent(new InputEvent("input", { bubbles: true, inputType: type, data: text || null }));
  }
  function writeDraft(text, input = composerInput()) {
    if (!input) return false;
    input.focus();
    if (input instanceof HTMLTextAreaElement) {
      textareaValueSetter?.call(input, text);
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.setSelectionRange(text.length, text.length);
      return true;
    }
    const selection = getSelection();
    selection?.selectAllChildren(input);
    if (typeof document.execCommand === "function") {
      if (text) document.execCommand("insertText", false, text);
      else document.execCommand("delete");
    } else emitInsert(input, text);
    if (readDraft(input) !== text.trim()) emitInsert(input, text);
    selection?.selectAllChildren(input);
    selection?.collapseToEnd();
    return true;
  }
  function blockOf(node, root4) {
    let current5 = node;
    while (current5 && current5 !== root4) {
      if (current5 instanceof HTMLElement && current5.parentElement === root4) return current5;
      current5 = current5.parentNode;
    }
    return null;
  }
  function sideHasPriorLine(root4, range, fromStart) {
    const slice = document.createRange();
    slice.selectNodeContents(root4);
    if (fromStart) slice.setEnd(range.startContainer, range.startOffset);
    else slice.setStart(range.endContainer, range.endOffset);
    if (slice.toString().includes("\n")) return true;
    return !!slice.cloneContents().querySelector("br");
  }
  function caretLine(input) {
    if (input instanceof HTMLTextAreaElement) {
      const { selectionStart, selectionEnd, value } = input;
      return {
        first: !value.slice(0, selectionStart).includes("\n"),
        last: !value.slice(selectionEnd).includes("\n")
      };
    }
    const selection = getSelection();
    if (!selection?.rangeCount || !input.contains(selection.anchorNode)) return { first: true, last: true };
    const range = selection.getRangeAt(0);
    const blocks = [...input.children].filter((el) => el instanceof HTMLElement);
    const start = blockOf(range.startContainer, input);
    const end = blockOf(range.endContainer, input);
    const firstBlock = !start || start === blocks[0];
    const lastBlock = !end || end === blocks[blocks.length - 1];
    const caret = range.getBoundingClientRect();
    const box = (start ?? input).getBoundingClientRect();
    const lineHeight = Number.parseFloat(getComputedStyle(start ?? input).lineHeight) || 24;
    if (caret.height) {
      return {
        first: firstBlock && caret.top - box.top < lineHeight,
        last: lastBlock && box.bottom - caret.bottom < lineHeight
      };
    }
    return {
      first: firstBlock && !sideHasPriorLine(start ?? input, range, true),
      last: lastBlock && !sideHasPriorLine(end ?? input, range, false)
    };
  }
  var scoped = (selector) => {
    const form = composerForm();
    return (form && queryVisible(selector, form)) ?? queryVisible(selector);
  };
  var stopButton = () => scoped(Sel.stopButton);
  var sendButton = () => {
    const button2 = scoped(Sel.sendButton);
    return button2 && !button2.matches(Sel.stopButton) ? button2 : null;
  };
  function submitComposer() {
    const button2 = sendButton();
    if (button2) {
      if (!button2.disabled) button2.click();
      return;
    }
    composerInput()?.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", code: "Enter", keyCode: 13, bubbles: true, cancelable: true }));
  }
  var isStopVisible = () => isVisible(stopButton());

  var logger10 = new Logger2("AppProtocol");
  var protocol = createEmitter();
  function parseNotification(data) {
    let value = data;
    if (typeof value === "string") {
      try {
        value = JSON.parse(value);
      } catch {
        return null;
      }
    }
    if (Array.isArray(value)) return null;
    if (!value || typeof value !== "object") return null;
    const envelope = value;
    const note = envelope.notification && typeof envelope.notification === "object" ? envelope.notification : envelope;
    if (typeof note.method !== "string") return null;
    const params = note.params && typeof note.params === "object" ? note.params : void 0;
    return { method: note.method, params };
  }
  function ingest(data) {
    if (Array.isArray(data)) {
      for (const item of data) ingest(item);
      return;
    }
    const note = parseNotification(data);
    if (!note) return;
    protocol.emit("note", note);
  }
  var wrappedListeners = /* @__PURE__ */ new WeakMap();
  var onmessageFns = /* @__PURE__ */ new WeakMap();
  function wrapListener(listener, target2) {
    const existing = wrappedListeners.get(listener);
    if (existing) return existing;
    const wrapped2 = (event) => {
      ingest(event.data);
      if (typeof listener === "function") listener.call(target2, event);
      else listener.handleEvent(event);
    };
    wrappedListeners.set(listener, wrapped2);
    return wrapped2;
  }
  function wrapPorts() {
    const proto = MessagePort.prototype;
    const add = proto.addEventListener;
    const remove = proto.removeEventListener;
    proto.addEventListener = function(type, listener, options) {
      if (type !== "message") return add.call(this, type, listener, options);
      return add.call(this, type, wrapListener(listener, this), options);
    };
    proto.removeEventListener = function(type, listener, options) {
      if (type !== "message") return remove.call(this, type, listener, options);
      return remove.call(this, type, wrappedListeners.get(listener) ?? listener, options);
    };
    const desc = Object.getOwnPropertyDescriptor(proto, "onmessage");
    if (desc?.set) {
      Object.defineProperty(proto, "onmessage", {
        configurable: true,
        enumerable: desc.enumerable,
        get() {
          return onmessageFns.has(this) ? onmessageFns.get(this) : desc.get?.call(this);
        },
        set(fn2) {
          onmessageFns.set(this, fn2);
          desc.set.call(this, function onmessage(event) {
            ingest(event.data);
            fn2?.call(this, event);
          });
        }
      });
    }
  }
  function wrapBridge() {
    const bridge2 = window.electronBridge;
    const subscribe6 = bridge2?.subscribeToWorkerMessages;
    if (!bridge2 || typeof subscribe6 !== "function") return;
    try {
      bridge2.subscribeToWorkerMessages = (workerId, cb) => subscribe6.call(bridge2, workerId, (msg) => {
        ingest(msg);
        cb(msg);
      });
    } catch (e3) {
      logger10.warn("electronBridge.subscribeToWorkerMessages is not writable", e3);
    }
  }
  function install() {
    addEventListener("message", (event) => ingest(event.data));
    try {
      wrapPorts();
    } catch (e3) {
      logger10.warn("MessagePort wrap failed", e3);
    }
    try {
      wrapBridge();
    } catch (e3) {
      logger10.warn("electronBridge wrap failed", e3);
    }
    logger10.info("Listening for app-server notifications");
  }
  install();

  var route_exports = {};
  __export(route_exports, {
    checkRoute: () => checkRoute,
    conversationIdFromHref: () => conversationIdFromHref,
    currentConversationId: () => currentConversationId,
    isHomePath: () => isHomePath,
    isProjectHome: () => isProjectHome,
    isTemporaryChat: () => isTemporaryChat,
    onRouteChange: () => onRouteChange,
    sameConversationId: () => sameConversationId
  });
  var logger11 = new Logger2("AppRoute");
  var POLL_MS = 500;
  var listeners2 = /* @__PURE__ */ new Set();
  var lastId = null;
  var lastKnownId = null;
  var stopWatching;
  var conversationIdFromHref = (href) => {
    const match = href.match(/(?:local:)?([\w-]{8,})/);
    return match?.[1] ?? null;
  };
  var bareConversationId = (value) => value.replace(/^local:/, "").split(":").at(-1) ?? value;
  function sameConversationId(a3, b3) {
    if (!a3 || !b3) return a3 === b3;
    if (a3 === b3) return true;
    return a3.endsWith(b3) || b3.endsWith(a3.replace(/^local:/, "")) || bareConversationId(a3) === bareConversationId(b3);
  }
  function selectedThreadId() {
    const selected2 = queryAll(Sel.threadRow).find((row3) => {
      const mark4 = row3.getAttribute("data-app-action-sidebar-thread-selected");
      const active5 = row3.getAttribute("data-app-action-sidebar-thread-active");
      const current5 = row3.getAttribute("aria-current");
      return mark4 === "true" || active5 === "true" || current5 === "page" || current5 === "true";
    });
    return selected2?.getAttribute("data-app-action-sidebar-thread-id") ?? null;
  }
  function composerThreadId() {
    const raw2 = document.querySelector(Sel.composerConversation)?.getAttribute("data-above-composer-conversation-id")?.trim();
    return raw2 || null;
  }
  function currentConversationId() {
    const selected2 = selectedThreadId();
    if (selected2) {
      lastKnownId = selected2;
      return selected2;
    }
    if (queryAll(Sel.threadRow).length > 0) {
      lastKnownId = null;
      return null;
    }
    const composer = composerThreadId();
    const id = lastKnownId && composer && sameConversationId(lastKnownId, composer) ? lastKnownId : composer;
    lastKnownId = id;
    return id;
  }
  var isHomePath = () => !currentConversationId();
  var isProjectHome = () => false;
  var isTemporaryChat = () => false;
  function check() {
    const id = currentConversationId();
    if (sameConversationId(id, lastId)) return;
    const { href } = location;
    const change = { prevHref: href, href, prevId: lastId, id };
    lastId = id;
    for (const listener of listeners2) {
      try {
        listener(change);
      } catch (e3) {
        logger11.error("Route listener failed", e3);
      }
    }
  }
  function startWatching() {
    const observer = new MutationObserver(check);
    const observe3 = () => {
      if (!document.body) return;
      observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["data-app-action-sidebar-thread-selected", "data-app-action-sidebar-thread-id", "data-above-composer-conversation-id"]
      });
    };
    observe3();
    const poll = setInterval(check, POLL_MS);
    return () => {
      observer.disconnect();
      clearInterval(poll);
    };
  }
  function checkRoute() {
    check();
  }
  function onRouteChange(listener) {
    listeners2.add(listener);
    if (!stopWatching) {
      lastId = currentConversationId();
      stopWatching = startWatching();
    }
    return () => {
      listeners2.delete(listener);
      if (listeners2.size) return;
      stopWatching?.();
      stopWatching = void 0;
    };
  }

  var TICK_MS = 250;
  var FALL_SETTLE_MS = 400;
  var generation = createEmitter();
  var generating = false;
  var quietSince = null;
  var stopRequested = false;
  var lastOutcome = "done";
  var protocolHeld = false;
  var started2 = false;
  var generationState = () => ({ generating, conversationId: currentConversationId() });
  var sameThread = (id) => {
    if (!id) return true;
    const current5 = currentConversationId();
    if (!current5) return true;
    return current5 === id || current5.endsWith(id) || id.endsWith(current5.replace(/^local:/, ""));
  };
  function outcomeOf(status) {
    if (status === "interrupted" || status === "aborted" || status === "cancelled") return "stopped";
    if (status === "failed" || status === "error") return "error";
    return "done";
  }
  function rawGenerating() {
    return protocolHeld || isStopVisible();
  }
  function settle(outcome3) {
    quietSince = null;
    generating = false;
    protocolHeld = false;
    generation.emit("fall", { conversationId: currentConversationId(), outcome: outcome3 });
    stopRequested = false;
    lastOutcome = "done";
  }
  function evaluate() {
    const now2 = rawGenerating();
    if (now2 && !generating) {
      generating = true;
      stopRequested = false;
      lastOutcome = "done";
      generation.emit("rise", { conversationId: currentConversationId() });
    }
    if (now2 || !generating) quietSince = null;
    else if (quietSince == null) quietSince = Date.now();
    else if (Date.now() - quietSince >= FALL_SETTLE_MS) settle(stopRequested ? "stopped" : lastOutcome);
  }
  function evaluateGeneration() {
    evaluate();
    generation.emit("tick", generationState());
  }
  function onRoute({ prevId, id }) {
    if (sameConversationId(prevId, id)) return;
    if (generating) {
      protocolHeld = false;
      quietSince = null;
      generating = false;
      stopRequested = false;
      lastOutcome = "done";
      generation.emit("fall", { conversationId: prevId, outcome: "left" });
    }
    generation.emit("context", { prevId, id, migrated: !prevId && !!id });
    evaluateGeneration();
  }
  function onNote(note) {
    if (!sameThread(note.params?.threadId)) return;
    if (note.method === "turn/started") {
      protocolHeld = true;
      evaluateGeneration();
      return;
    }
    if (note.method === "turn/interrupt") {
      protocolHeld = false;
      lastOutcome = "stopped";
      stopRequested = true;
      evaluateGeneration();
      return;
    }
    if (note.method === "turn/completed") {
      protocolHeld = false;
      lastOutcome = outcomeOf(note.params?.turn?.status);
      if (lastOutcome === "stopped") stopRequested = true;
      evaluateGeneration();
    }
  }
  function onClick(event) {
    if (event.target instanceof Element && event.target.closest(Sel.stopButton)) {
      stopRequested = true;
      protocolHeld = false;
    }
  }
  function startGeneration() {
    if (started2) return;
    started2 = true;
    protocol.on("note", onNote);
    onRouteChange(onRoute);
    document.addEventListener("click", onClick, true);
    every(evaluateGeneration, TICK_MS);
  }

  var generation_exports2 = {};
  __export(generation_exports2, {
    generation: () => generation2,
    generationState: () => generationState2,
    startGeneration: () => startGeneration2
  });

  var composer_exports2 = {};
  __export(composer_exports2, {
    caretLine: () => caretLine2,
    composerForm: () => composerForm2,
    composerInput: () => composerInput2,
    isComposerInput: () => isComposerInput2,
    isStopVisible: () => isStopVisible2,
    readDraft: () => readDraft2,
    sendButton: () => sendButton2,
    stopButton: () => stopButton2,
    submitComposer: () => submitComposer2,
    writeDraft: () => writeDraft2
  });

  var selectors_exports2 = {};
  __export(selectors_exports2, {
    Sel: () => Sel2
  });
  var Sel2 = {
    sidebarScroll: "[data-app-action-sidebar-scroll], [data-slate-sidebar-content]:not([inert])",
    rail: "[data-app-navigation-rail]",
    menuButton: 'button[aria-haspopup="menu"]',
    oldSidebar: "#stage-slideover-sidebar",
    oldRail: "#stage-sidebar-tiny-bar",
    oldProfile: '[data-testid="accounts-profile-button"]',
    conversationSidebar: "#app-shell-sidebar, aside.app-shell-left-panel",
    profile: 'button[aria-label="Open profile menu" i]',
    sidebars: "[data-app-action-sidebar-scroll], [data-slate-sidebar-content]:not([inert]), [data-app-navigation-rail], #stage-slideover-sidebar, #stage-sidebar-tiny-bar, nav",
    conversationLink: 'a[href*="/c/"]',
    sidebarConversationRow: "[data-sidebar-chatgpt-conversation-key]",
    sidebarIndicator: "[data-sidebar-indicator]",
    timelineScroll: "[data-app-action-timeline-scroll]",
    conversationTarget: "[data-chatgpt-conversation-selection-target]",
    newTurn: "[data-turn-key]",
    oldTurn: 'section[data-testid^="conversation-turn-"], article[data-testid^="conversation-turn-"]',
    turn: '[data-turn-key], section[data-testid^="conversation-turn-"], article[data-testid^="conversation-turn-"]',
    messageUnit: "[data-chatgpt-search-message-ids], [data-content-search-unit-key]",
    oldMessage: "[data-message-id], [data-history-message-id]",
    authorRole: "[data-message-author-role], [data-conversation-role]",
    userBubble: '[class~="group/user-message"], [data-user-message-bubble]',
    assistantReply: "[data-response-annotation-target]",
    oldThread: "#thread",
    turnActions: '.turn-action-controls, [data-testid="copy-turn-action-button"], [data-testid="good-response-turn-action-button"]',
    readAloud: 'button:is([aria-label="Read aloud" i], [aria-label^="Read aloud" i], [aria-label="Stop reading" i], [aria-label^="Stop reading" i], [aria-label="朗读"], [aria-label^="朗读"], [aria-label="停止朗读"], [data-testid*="read-aloud" i])',
    generatedImage: '[class~="group/generated-image-preview"], img[alt="Generated image"]',
    markdown: ".markdown, .prose, [data-markdown-han-text]",
    userBody: '.whitespace-pre-wrap, [class~="group/user-message"], [data-user-message-bubble]',
    searchUnit: "[data-chatgpt-search-unit-key], [data-content-search-unit-key]",
    assistantMarkdown: "[data-markdown-text-style='assistant-message']",
    activityHeader: '[class*="group/activity-header"]',
    recovery: ".text-chatgpt-recovery",
    turnBusy: '[role="status"][aria-busy="true"], .result-streaming',
    composerInput: 'textarea[name="prompt"], #mobile-composer-prompt, #prompt-textarea, form [contenteditable="true"].ProseMirror',
    composerConversation: "[data-above-composer-conversation-id]",
    oldComposerForm: 'form[data-type="unified-composer"]',
    sendButton: '[data-testid="send-button"], [data-testid="composer-submit-button"]:not([aria-label*="top" i]), button[aria-label="Send prompt" i], button[aria-label="Send message" i], form button[aria-label="Send" i], button[aria-label^="发送"]',
    stopButton: '[data-testid="stop-button"], button[aria-label^="Stop stream" i], button[aria-label^="Stop generat" i], button[aria-label^="Stop answer" i], form button[aria-label="Stop" i], form button[aria-label="停止"], button[aria-label^="停止生成"], button[aria-label^="停止回答"]',
    composerFooter: "#thread-bottom-container",
    modelTrigger: '[data-testid="model-switcher-dropdown-button"], button[aria-label="Model selector" i], button[aria-label="Select ChatGPT model" i]',
    modelItem: '[role="menu"] [data-testid^="model-switcher-"], [role="menuitem"][data-testid^="model-switcher-"], [role="menu"] [role="menuitemradio"], [role="menu"] [data-reasoning-slider]',
    effortSlider: '[role="menu"] [data-reasoning-slider]',
    homeHeading: 'main h1:not([aria-hidden="true"]), [data-testid="home-heading"]',
    headerMore: 'button[aria-label="More" i], button[aria-label="更多"], button[aria-label="Chat actions" i], button[aria-label="聊天操作"], button[aria-label="对话操作"], button.conversation-header-control[aria-haspopup="menu"], [data-app-shell-header-toolbar] button[aria-haspopup="menu"]',
    settingsNav: 'nav[aria-label="Settings" i], nav[aria-label="设置"], nav[aria-label="設定"]',
    settingsAccountName: "#account-name",
    settingsAccountUsername: "#account-username",
    settingsAccountEmail: "#account-email",
    settingsAccountPlan: "#account-plan",
    settingsAccountAge: "#account-age-verification",
    rightPanel: "aside[data-app-shell-focus-area='right-panel']",
    summaryPanel: "[data-summary-panel-variant]"
  };

  var ZERO_WIDTH2 = /[​-‍﻿]/g;
  var composerInput2 = () => visible(Sel2.composerInput);
  var isComposerInput2 = (el) => el instanceof HTMLElement && el.matches(Sel2.composerInput);
  var composerForm2 = (input = composerInput2()) => input?.closest("form") ?? document.querySelector(Sel2.oldComposerForm);
  function readDraft2(input = composerInput2()) {
    if (!input) return "";
    if (input instanceof HTMLTextAreaElement) return input.value.replace(ZERO_WIDTH2, "").trim();
    const clone3 = input.cloneNode(true);
    for (const chip of clone3.querySelectorAll('[contenteditable="false"], button')) chip.remove();
    const paragraphs = [...clone3.querySelectorAll("p")].map((p3) => p3.textContent ?? "").join("\n");
    return (paragraphs.trim() ? paragraphs : clone3.textContent ?? "").replace(ZERO_WIDTH2, "").trim();
  }
  var textareaValueSetter2 = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")?.set;
  function writeDraft2(text, input = composerInput2()) {
    if (!input) return false;
    input.focus();
    if (input instanceof HTMLTextAreaElement) {
      textareaValueSetter2?.call(input, text);
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.setSelectionRange(text.length, text.length);
      return true;
    }
    const selection = getSelection();
    selection?.selectAllChildren(input);
    const inserted = text ? document.execCommand("insertText", false, text) : document.execCommand("delete");
    if (!inserted) {
      input.textContent = text;
      input.dispatchEvent(new InputEvent("input", { bubbles: true, inputType: "insertText", data: text }));
    }
    selection?.selectAllChildren(input);
    selection?.collapseToEnd();
    return true;
  }
  function caretLine2(input) {
    if (input instanceof HTMLTextAreaElement) {
      const { selectionStart, selectionEnd, value } = input;
      return {
        first: !value.slice(0, selectionStart).includes("\n"),
        last: !value.slice(selectionEnd).includes("\n")
      };
    }
    const selection = getSelection();
    if (!selection?.rangeCount) return { first: true, last: true };
    const caret = selection.getRangeAt(0).getBoundingClientRect();
    const box = input.getBoundingClientRect();
    const lineHeight = Number.parseFloat(getComputedStyle(input).lineHeight) || 24;
    if (!caret.height) return { first: true, last: true };
    return { first: caret.top - box.top < lineHeight, last: box.bottom - caret.bottom < lineHeight };
  }
  var scoped2 = (selector) => {
    const form = composerForm2();
    return (form && visible(selector, form)) ?? visible(selector);
  };
  var stopButton2 = () => scoped2(Sel2.stopButton);
  var sendButton2 = () => {
    const button2 = scoped2(Sel2.sendButton);
    return button2 && !button2.matches(Sel2.stopButton) ? button2 : null;
  };
  function submitComposer2() {
    const button2 = sendButton2();
    if (button2) {
      if (!button2.disabled) button2.click();
      return;
    }
    composerInput2()?.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", code: "Enter", keyCode: 13, bubbles: true, cancelable: true }));
  }
  var isStopVisible2 = () => isVisible(stopButton2());

  var route_exports2 = {};
  __export(route_exports2, {
    checkRoute: () => checkRoute2,
    conversationIdFromHref: () => conversationIdFromHref2,
    currentConversationId: () => currentConversationId2,
    isHomePath: () => isHomePath2,
    isProjectHome: () => isProjectHome2,
    isTemporaryChat: () => isTemporaryChat2,
    onRouteChange: () => onRouteChange2,
    sameConversationId: () => sameConversationId2
  });
  var logger12 = new Logger2("Route");
  var CONVERSATION_PATH2 = /\/c\/(?!local-)([\w-]+)/;
  var HREF_POLL_MS = 500;
  var conversationIdFromHref2 = (href) => {
    try {
      return new URL(href, location.origin).pathname.match(CONVERSATION_PATH2)?.[1] ?? null;
    } catch {
      return null;
    }
  };
  var bareConversationId2 = (value) => value.replace(/^local:/, "").split(":").at(-1) ?? value;
  function sameConversationId2(a3, b3) {
    if (!a3 || !b3) return a3 === b3;
    if (a3 === b3) return true;
    return a3.endsWith(b3) || b3.endsWith(a3.replace(/^local:/, "")) || bareConversationId2(a3) === bareConversationId2(b3);
  }
  var currentConversationId2 = () => location.pathname.match(CONVERSATION_PATH2)?.[1] ?? null;
  var isHomePath2 = () => location.pathname === "/";
  var PROJECT_HOME = /^\/g\/g-p-[^/]+(?:\/project)?\/?$/;
  var isProjectHome2 = () => PROJECT_HOME.test(location.pathname);
  var isTemporaryChat2 = () => new URLSearchParams(location.search).get("temporary-chat") === "true";
  var listeners3 = /* @__PURE__ */ new Set();
  var lastHref = typeof location !== "undefined" ? location.href : "";
  var lastId2 = typeof location !== "undefined" ? currentConversationId2() : null;
  var stopWatching2;
  function check2() {
    if (location.href === lastHref) return;
    const change = { prevHref: lastHref, href: location.href, prevId: lastId2, id: currentConversationId2() };
    lastHref = change.href;
    lastId2 = change.id;
    for (const listener of listeners3) {
      try {
        listener(change);
      } catch (e3) {
        logger12.error("Route listener failed", e3);
      }
    }
  }
  function startWatching2() {
    const controller9 = new AbortController();
    const { navigation } = pageWindow;
    navigation?.addEventListener("currententrychange", () => queueMicrotask(check2), { signal: controller9.signal });
    addEventListener("popstate", check2, { signal: controller9.signal });
    const poll = setInterval(check2, HREF_POLL_MS);
    return () => {
      controller9.abort();
      clearInterval(poll);
    };
  }
  function checkRoute2() {
    check2();
  }
  function onRouteChange2(listener) {
    listeners3.add(listener);
    if (!stopWatching2) {
      lastHref = location.href;
      lastId2 = currentConversationId2();
      stopWatching2 = startWatching2();
    }
    return () => {
      listeners3.delete(listener);
      if (listeners3.size) return;
      stopWatching2?.();
      stopWatching2 = void 0;
    };
  }

  var thread_exports = {};
  __export(thread_exports, {
    chainSummary: () => chainSummary,
    hasThreadShell: () => hasThreadShell,
    isReversedScroller: () => isReversedScroller,
    isRole: () => isRole,
    listTurns: () => listTurns,
    outerMessageUnits: () => outerMessageUnits,
    pageConversationKey: () => pageConversationKey,
    searchUnitRole: () => searchUnitRole,
    threadRoot: () => threadRoot,
    threadScroller: () => threadScroller,
    turnSummary: () => turnSummary,
    unitMessageIds: () => unitMessageIds
  });
  var ROLE_ATTRS = ["data-turn", "data-message-author-role", "data-conversation-role"];
  var UNIT_ROLE = /:(user|assistant)$/;
  var MESSAGE_UNIT = `${Sel2.messageUnit}, ${Sel2.oldMessage}`;
  var isRole = (value) => value === "user" || value === "assistant";
  var hasTimeline = () => !!document.querySelector(Sel2.timelineScroll);
  var hasThreadShell = () => !!visible(Sel2.timelineScroll);
  var pageConversationKey = () => currentConversationId2() ?? document.querySelector(Sel2.composerConversation)?.getAttribute("data-above-composer-conversation-id") ?? "";
  var threadRoot = () => hasTimeline() ? visible(Sel2.timelineScroll) : document;
  function threadScroller() {
    if (hasTimeline()) return visible(Sel2.timelineScroll);
    const turn = document.querySelector(Sel2.turn);
    for (let el = turn?.parentElement; el; el = el.parentElement) {
      const { overflowY } = getComputedStyle(el);
      if ((overflowY === "auto" || overflowY === "scroll") && el.scrollHeight > el.clientHeight) return el;
    }
    return document.scrollingElement;
  }
  var searchUnitRole = (unit) => {
    const fromKey = (unit.getAttribute("data-chatgpt-search-unit-key") ?? unit.getAttribute("data-content-search-unit-key"))?.match(UNIT_ROLE)?.[1];
    if (isRole(fromKey)) return fromKey;
    const fromAttr = unit.getAttribute("data-conversation-role") ?? unit.getAttribute("data-message-author-role") ?? unit.closest("[data-conversation-role], [data-message-author-role]")?.getAttribute("data-conversation-role") ?? unit.closest("[data-conversation-role], [data-message-author-role]")?.getAttribute("data-message-author-role");
    if (isRole(fromAttr)) return fromAttr;
    const hasUser = unit.matches(Sel2.userBubble) || !!unit.querySelector(Sel2.userBubble);
    const hasAssistant = unit.matches(Sel2.assistantReply) || unit.matches(Sel2.assistantMarkdown) || !!unit.querySelector(`${Sel2.assistantReply}, ${Sel2.assistantMarkdown}`);
    if (hasUser && !hasAssistant) return "user";
    if (hasAssistant && !hasUser) return "assistant";
    return null;
  };
  var roleUnits = (root4) => [...root4.querySelectorAll(Sel2.searchUnit)].filter((unit) => searchUnitRole(unit) && !unit.parentElement?.closest(Sel2.searchUnit));
  var ownMessageIds = (el) => {
    const raw2 = el.getAttribute("data-chatgpt-search-message-ids") ?? el.getAttribute("data-message-id") ?? el.getAttribute("data-history-message-id") ?? el.getAttribute("data-response-annotation-target") ?? el.getAttribute("data-response-update-item");
    if (raw2) return raw2.split(/\s+/).filter(Boolean);
    const fromUnit = el.getAttribute("data-content-search-unit-key")?.split(":").at(-1);
    return fromUnit ? [fromUnit] : [];
  };
  function unitMessageIds(unit) {
    const own = ownMessageIds(unit);
    return own.length ? own : [...new Set([...unit.querySelectorAll(MESSAGE_UNIT)].flatMap(ownMessageIds))];
  }
  function outerMessageUnits(root4 = threadRoot()) {
    if (!root4) return [];
    const units = roleUnits(root4);
    return units.length ? units : [...root4.querySelectorAll(MESSAGE_UNIT)].filter((unit) => !unit.parentElement?.closest(MESSAGE_UNIT));
  }
  function chainRole(ids, chain) {
    for (let i3 = ids.length - 1; i3 >= 0; i3--) {
      const found = chain.find((message) => message.id === ids[i3]);
      if (found) return found.role;
    }
    return null;
  }
  function domRole(el) {
    for (const attr of ROLE_ATTRS) {
      const value = el.getAttribute(attr) ?? el.querySelector(`[${attr}]`)?.getAttribute(attr);
      if (isRole(value)) return value;
    }
    if (el.querySelector(Sel2.markdown) || el.querySelector(Sel2.generatedImage)) return "assistant";
    return null;
  }
  var isOuterTurn = (el) => !el.parentElement?.closest(Sel2.turn);
  function listTurns() {
    const chain = conversationData(currentConversationId2())?.chain ?? [];
    const parts = [...threadRoot()?.querySelectorAll(Sel2.turn) ?? []].filter(isOuterTurn).flatMap((el) => {
      const units = roleUnits(el);
      const pieces = units.length ? units.map((unit) => ({ el: unit, known: searchUnitRole(unit) })) : [{ el, known: null }];
      if (units.length && !pieces.some((piece) => piece.known === "assistant")) {
        const outside2 = (node) => !units.some((unit) => unit.contains(node)) && normalizeText(node.textContent ?? "");
        const title = [...el.querySelectorAll(Sel2.assistantMarkdown)].find((node) => outside2(node) && !STATUS_LINE.test(normalizeText(node.textContent ?? "")));
        const activity = [...el.querySelectorAll(Sel2.activityHeader)].findLast(outside2);
        const assistant = title ?? activity;
        if (assistant) pieces.push({ el: assistant, known: "assistant" });
      }
      return pieces;
    });
    return parts.map(({ el, known: known2 }, index) => {
      const messageIds = known2 ? unitMessageIds(el) : outerMessageUnits(el).flatMap(unitMessageIds);
      const role = known2 ?? domRole(el) ?? chainRole(messageIds, chain) ?? (index % 2 ? "assistant" : "user");
      const host2 = el.closest(Sel2.turn) ?? el;
      const activityBusy = !el.closest(Sel2.searchUnit) && !!host2.querySelector(Sel2.turnBusy);
      const streaming = role === "assistant" && (el.matches(Sel2.turnBusy) || !!el.querySelector(Sel2.turnBusy) || activityBusy);
      return { el, role, messageIds, streaming };
    });
  }
  var NOT_CONTENT = "[data-bloom], .sr-only";
  var SKIP_LINE = /^(?:\d+\s+sources?|web search|searched|thought for|worked for|reasoned|thinking)\b/i;
  var STATUS_LINE = /^(?:analyzed|analyzing|analysis paused|analysis errored|analysis error)$/i;
  var summaries = /* @__PURE__ */ new WeakMap();
  function turnSummary(turn) {
    const scope = turn.el.closest(Sel2.turn) ?? turn.el;
    const length = scope.textContent?.length ?? 0;
    const cached = summaries.get(turn.el);
    if (cached?.length === length) return cached.summary;
    const summary = computeSummary(turn);
    summaries.set(turn.el, { length, summary });
    return summary;
  }
  function groupTitles(scope) {
    const seen2 = /* @__PURE__ */ new Set();
    const titles = [];
    for (const node of scope.querySelectorAll(Sel2.assistantMarkdown)) {
      if (node.closest(Sel2.searchUnit)) continue;
      const text = normalizeText(node.textContent ?? "");
      if (!text || STATUS_LINE.test(text) || SKIP_LINE.test(text) || seen2.has(text)) continue;
      seen2.add(text);
      titles.push(text);
    }
    return titles;
  }
  function computeSummary(turn) {
    const images = turn.el.querySelectorAll(Sel2.generatedImage).length;
    if (turn.role === "assistant" && images) return images > 1 ? `Image ×${images}` : "Image";
    const scope = turn.el.closest(Sel2.turn);
    if (turn.role === "assistant" && scope && turn.el.matches(Sel2.assistantMarkdown) && !turn.el.closest(Sel2.searchUnit)) {
      const titles = groupTitles(scope);
      if (titles.length) return titles.join(" · ");
    }
    const body = turn.el.querySelector(turn.role === "assistant" ? `${Sel2.markdown}, ${Sel2.assistantMarkdown}` : Sel2.userBody) ?? turn.el;
    const extras = [...body.querySelectorAll(NOT_CONTENT)].map((el) => normalizeText(el.textContent ?? "")).filter(Boolean);
    const text = extras.reduce((rest, extra) => rest.replace(extra, "\n"), body.innerText || body.textContent || "");
    const lines = text.split("\n").map(normalizeText).filter((line) => line && !SKIP_LINE.test(line) && !STATUS_LINE.test(line));
    if (lines.length) return lines.join(" ");
    if (turn.role === "assistant" && scope) {
      const titles = groupTitles(scope);
      if (titles.length) return titles.join(" · ");
    }
    const status = text.split("\n").map(normalizeText).filter((line) => STATUS_LINE.test(line));
    if (status.length) return status.at(-1) ?? "";
    return turn.role === "user" && turn.el.querySelector("img, a[download], [data-testid*=file]") ? "File" : "";
  }
  function chainSummary(message) {
    if (message.text) return normalizeText(message.text);
    if (message.imageCount) return message.imageCount > 1 ? `Image ×${message.imageCount}` : "Image";
    return message.hasFiles ? "File" : "";
  }
  var isReversedScroller = (scroller) => scroller.matches(Sel2.timelineScroll) && getComputedStyle(scroller).flexDirection === "column-reverse";

  var TICK_MS2 = 250;
  var FALL_SETTLE_MS2 = 400;
  var MIGRATION_WINDOW_MS = 6e4;
  var HANDOFF_HOLD_MS = 5e3;
  var BUSY_TURN = `:is(${Sel2.turn}) :is(${Sel2.turnBusy})`;
  var ROW_KEY = "data-sidebar-chatgpt-conversation-key";
  var INDICATOR = "data-sidebar-indicator";
  var ROW_ID = /:([0-9a-f-]{36})$/i;
  var generation2 = createEmitter();
  var activeRequests = /* @__PURE__ */ new Set();
  var ignoredRequests = /* @__PURE__ */ new Set();
  var generating2 = false;
  var riseAt = 0;
  var quietSince2 = null;
  var stopRequested2 = false;
  var staleDom = false;
  var holdUntil = 0;
  var domSeen = false;
  var lastEnd = null;
  var started3 = false;
  var indicators = /* @__PURE__ */ new Map();
  var generationState2 = () => ({ generating: generating2, conversationId: currentConversationId2() });
  var domGenerating = () => isStopVisible2() || !!threadRoot()?.querySelector(BUSY_TURN);
  function rawGenerating2() {
    const dom = domGenerating();
    if (!dom) staleDom = false;
    else if (!staleDom) {
      holdUntil = 0;
      domSeen = true;
    }
    return [...activeRequests].some((id) => !ignoredRequests.has(id)) || dom && !staleDom || Date.now() < holdUntil;
  }
  function outcome() {
    if (lastEnd?.error) return "error";
    return stopRequested2 ? "stopped" : "done";
  }
  function settle2() {
    quietSince2 = null;
    generating2 = false;
    domSeen = false;
    generation2.emit("fall", { conversationId: currentConversationId2(), outcome: outcome() });
    stopRequested2 = false;
    lastEnd = null;
  }
  function evaluate2() {
    const now2 = rawGenerating2();
    if (now2 && !generating2) {
      generating2 = true;
      riseAt = Date.now();
      stopRequested2 = false;
      lastEnd = null;
      generation2.emit("rise", { conversationId: currentConversationId2() });
    }
    if (now2 || !generating2) quietSince2 = null;
    else if (quietSince2 == null) quietSince2 = Date.now();
    else if (Date.now() - quietSince2 >= FALL_SETTLE_MS2) settle2();
  }
  function evaluateGeneration2() {
    evaluate2();
    generation2.emit("tick", generationState2());
  }
  function onRoute2({ prevId, id }) {
    if (prevId === id) return;
    const migrated = !prevId && !!id && (generating2 || Date.now() - riseAt < MIGRATION_WINDOW_MS);
    if (!migrated && generating2) {
      for (const request2 of activeRequests) ignoredRequests.add(request2);
      staleDom = domGenerating();
      holdUntil = 0;
      domSeen = false;
      quietSince2 = null;
      generating2 = false;
      stopRequested2 = false;
      lastEnd = null;
      generation2.emit("fall", { conversationId: prevId, outcome: "left" });
    }
    generation2.emit("context", { prevId, id, migrated });
    evaluateGeneration2();
  }
  function scanSidebar() {
    const current5 = currentConversationId2();
    for (const row3 of document.querySelectorAll(Sel2.sidebarConversationRow)) {
      const id = row3.getAttribute(ROW_KEY)?.match(ROW_ID)?.[1];
      if (!id) continue;
      const state3 = row3.querySelector(Sel2.sidebarIndicator)?.getAttribute(INDICATOR) ?? "";
      const prev = indicators.get(id);
      if (prev === state3) continue;
      indicators.set(id, state3);
      if (prev === "working" && state3 === "unread" && id !== current5) generation2.emit("background", { conversationId: id });
    }
  }
  function onClick2(event) {
    if (event.target instanceof Element && event.target.closest(Sel2.stopButton)) {
      stopRequested2 = true;
      holdUntil = 0;
    }
  }
  function startGeneration2() {
    if (started3) return;
    started3 = true;
    network.on("generate-start", ({ requestId }) => {
      activeRequests.add(requestId);
      evaluateGeneration2();
    });
    network.on("generate-end", (end) => {
      activeRequests.delete(end.requestId);
      if (ignoredRequests.delete(end.requestId)) return;
      lastEnd = end;
      holdUntil = end.handoff && !end.error && !stopRequested2 && !domSeen ? Date.now() + HANDOFF_HOLD_MS : 0;
      evaluateGeneration2();
    });
    onRouteChange2(onRoute2);
    document.addEventListener("click", onClick2, true);
    every(evaluateGeneration2, TICK_MS2);
    void whenDomReady().then(() => {
      watchBody(evaluate2);
      watchBody(scanSidebar);
      new MutationObserver(scanSidebar).observe(document.body, { subtree: true, attributes: true, attributeFilter: [INDICATOR] });
    });
  }

  var impl2 = () => pickHost(generation_exports2, generation_exports);
  var startGeneration3 = bridgeValue(() => impl2().startGeneration, startGeneration2);
  var generation3 = bridgeValue(() => impl2().generation, generation2);
  var generationState3 = bridgeValue(() => impl2().generationState, generationState2);

  var SLOT = "__bloomHost";
  var logger13 = new Logger2("Boot");
  var BLOOM_CHROME = [
    '[data-bloom="navigator"]',
    '[data-bloom="settings"]',
    '[data-bloom="history-hud"]',
    '[data-bloom="history-dialog"]',
    '[data-bloom="star-list"]',
    '[data-bloom="entry"]',
    '[data-bloom="menu-entry"]',
    '[data-bloom="menu-flyout"]',
    '[data-bloom="message-star"]',
    '[data-bloom="starred"]',
    '[data-bloom="chat-star"]',
    '[data-bloom="queue"]',
    '[data-bloom="recent"]',
    '[data-bloom="quote-chip"]',
    '[data-bloom="quote-back"]',
    '[data-bloom="cls"]',
    '[data-bloom="timestamp"]',
    '[data-bloom="tooltip"]',
    '[data-bloom="notices"]'
  ].join(", ");
  var BLOOM_MARKS = [
    "data-bloom-greeting",
    "data-bloom-placeholder",
    "data-bloom-streamer-open",
    "data-bloom-share",
    "data-bloom-invite",
    "data-bloom-csi-avatar",
    "data-bloom-csi-sized"
  ];
  function sweepBloomChrome() {
    if (typeof document === "undefined" || !document.documentElement) return;
    for (const el of document.querySelectorAll(BLOOM_CHROME)) el.remove();
    for (const name of BLOOM_MARKS) {
      for (const el of document.querySelectorAll(`[${name}]`)) el.removeAttribute(name);
    }
    for (const el of document.querySelectorAll("[data-bloom-text]")) {
      el.removeAttribute("data-bloom-text");
      el.style.removeProperty("--bloom-text-size");
      el.style.removeProperty("--bloom-text");
    }
  }
  function halt(instance) {
    logger13.warn("Replacing another Bloom++ instance", instance.VERSION);
    if (instance.destroy) {
      instance.destroy();
      return;
    }
    for (const plugin of instance.plugins?.values() ?? []) {
      try {
        plugin.stop?.();
      } catch (e3) {
        logger13.error("Failed to stop previous plugin", e3);
      }
      plugin.styles = "";
      plugin.start = void 0;
    }
    dropBloomStyles();
  }
  function retireBloom(previous2) {
    const host2 = pageWindow;
    const seen2 = /* @__PURE__ */ new Set();
    for (const candidate of [previous2, host2.Bloom, host2[SLOT]]) {
      if (!candidate || seen2.has(candidate)) continue;
      seen2.add(candidate);
      try {
        halt(candidate);
      } catch (e3) {
        logger13.error("Failed to retire Bloom++", e3);
      }
    }
    sweepBloomChrome();
  }
  function bindBloom(bloom) {
    const host2 = pageWindow;
    try {
      delete host2.Bloom;
    } catch {
    }
    Object.defineProperty(host2, "Bloom", { value: bloom, configurable: true, writable: true });
    Object.defineProperty(host2, SLOT, { value: bloom, configurable: true, writable: true });
  }

  var FRAMEWORK_FLOATING_ENTRY_ID = "uspp.settingsEntry";
  function afterNextFrame(callback) {
    const hasRaf = typeof requestAnimationFrame === "function";
    let raf2 = 0;
    const done = () => {
      clearTimeout(timeout);
      if (hasRaf && raf2) cancelAnimationFrame(raf2);
      setTimeout(callback, 0);
    };
    const timeout = setTimeout(done, 35);
    if (hasRaf) raf2 = requestAnimationFrame(done);
  }
  function drop(U3) {
    try {
      U3.removeSlotItem?.("floating", FRAMEWORK_FLOATING_ENTRY_ID);
    } catch {
    }
  }
  function watchFrameworkFloatingEntry(U3) {
    if (!U3) return () => {
    };
    let cancelled = false;
    let hostReady = false;
    const timers = [];
    const dropWhenHostCanHear = () => {
      if (cancelled) return;
      if (hostReady) {
        drop(U3);
        return;
      }
      afterNextFrame(() => {
        if (cancelled) return;
        hostReady = true;
        drop(U3);
      });
    };
    dropWhenHostCanHear();
    for (const ms of [350, 600]) timers.push(setTimeout(dropWhenHostCanHear, ms));
    const off = U3.onSlotChange?.("floating", dropWhenHostCanHear);
    return () => {
      cancelled = true;
      for (const t3 of timers) clearTimeout(t3);
      if (typeof off === "function") off();
    };
  }

  var LEGACY_KEY = "BloomSettings";
  var FLAG = "bloom:migrated-to-uspp";
  function markMigrated() {
    try {
      localStorage.setItem(FLAG, "1");
    } catch {
    }
  }
  function isRecord2(value) {
    return !!value && typeof value === "object" && !Array.isArray(value);
  }
  function usppHasKey(U3, name, key) {
    const row3 = U3.PlainSettings?.plugins?.[name];
    return isRecord2(row3) && key in row3;
  }
  function applyLegacy(bag2) {
    const U3 = getU();
    if (!U3) return;
    for (const [id, entry2] of Object.entries(bag2.plugins)) {
      if (!isRecord2(entry2)) continue;
      const name = usppNameOf(id);
      if (typeof entry2.enabled === "boolean" && !usppHasKey(U3, name, "enabled")) {
        U3.setPluginEnabled?.(name, entry2.enabled);
      }
      const store = U3.plugins?.[name]?.settings?.store;
      const plain = U3.PlainSettings?.plugins;
      for (const [key, value] of Object.entries(entry2)) {
        if (key === "enabled" || usppHasKey(U3, name, key)) continue;
        if (store) store[key] = value;
        else if (plain) (plain[name] ??= {})[key] = value;
      }
    }
  }
  function migrateBloomSettings() {
    if (typeof localStorage === "undefined") return;
    const bag2 = parseBag(readStored(LEGACY_KEY));
    if (bag2) applyLegacy(bag2);
    markMigrated();
  }

  var logger14 = new Logger2("Bloom");
  var SHORTCUT = "__bloomOnShortcut";
  var stopFloating;
  function unwatchFrameworkFloatingEntry() {
    stopFloating?.();
    stopFloating = void 0;
  }
  function onShortcut(event) {
    if (event.isComposing || !event.shiftKey || !(event.metaKey || event.ctrlKey)) return;
    if (event.key !== "b" && event.key !== "B") return;
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();
    const ours = isPanelOpen();
    closePanel();
    for (const el of document.querySelectorAll("[data-bloom='settings']")) el.remove();
    if (!ours) togglePanel();
  }
  function bindShortcut() {
    const host2 = pageWindow;
    if (host2[SHORTCUT]) document.removeEventListener("keydown", host2[SHORTCUT], true);
    host2[SHORTCUT] = onShortcut;
    document.addEventListener("keydown", onShortcut, true);
  }
  function unbindShortcut() {
    document.removeEventListener("keydown", onShortcut, true);
    const host2 = pageWindow;
    if (host2[SHORTCUT] === onShortcut) delete host2[SHORTCUT];
  }
  var Bloom = {
    get VERSION() {
      return bloomVersion();
    },
    get plugins() {
      return plugins;
    },
    destroy() {
      unbindShortcut();
      destroyPlugins();
      dropBloomStyles();
      sweepBloomChrome();
    }
  };
  var boot_default = definePlugin({
    name: "BloomBoot",
    description: "Starts Bloom++ host services and migrates settings.",
    authors: ["Bloom++"],
    tags: ["ui"],
    icon: "bloom",
    required: true,
    hidden: true,
    startAt: "Init" /* Init */,
    start() {
      migrateBloomSettings();
      retireBloom(pageWindow.Bloom);
      bindBloom(Bloom);
      registerStyle("base", base_css_default);
      startGeneration3();
      if (isAppHost()) {
        bindShortcut();
        unwatchFrameworkFloatingEntry();
        stopFloating = watchFrameworkFloatingEntry(getU());
      }
      logger14.info(`Bloom++ ${Bloom.VERSION} ${isAppHost() ? "app host " : ""}starting`);
    },
    stop() {
      unwatchFrameworkFloatingEntry();
      Bloom.destroy();
    }
  });

  var landmarks_exports = {};
  __export(landmarks_exports, {
    syncLandmarks: () => syncLandmarks,
    watchLandmarks: () => watchLandmarks
  });
  var logger15 = new Logger2("AppLandmarks");
  var REQUIRED = {
    Settings: [Sel.rail],
    WiderChat: [":root"],
    StreamerMode: [Sel.sidebarScroll, Sel.rail],
    ComposerOpacity: [Sel.composer, Sel.composerInput],
    ResponseNotification: [Sel.composerInput],
    InputHistory: [Sel.composerInput],
    Continue: [Sel.composerInput],
    StarChats: [Sel.turn],
    BetterNavigator: [Sel.timelineScroll, Sel.turn],
    BetterQuotes: [Sel.turn],
    MessageTimestamps: [Sel.turn],
    // The conversation list unmounts when the sidebar is collapsed; keep the
    // switcher (Ctrl+`) alive as long as the official rail is still up.
    RecentTopics: [Sel.sidebarScroll, Sel.rail]
  };
  function syncLandmarks() {
    const home2 = isHomePath();
    for (const [name, selectors] of Object.entries(REQUIRED)) {
      const plugin = plugins.get(name);
      if (!plugin || plugin.required || !isPluginEnabled(plugin)) {
        setPluginIssue(name, null);
        continue;
      }
      const found = selectors.some((selector) => queryVisible(selector));
      setPluginIssue(name, found || home2 && selectors.includes(Sel.turn) ? null : selectors);
      if (!found) {
        if (!isPluginStarted(plugin.name)) continue;
        haltPlugin(plugin);
        logger15.warn(`${name} paused; missing ${selectors.join(", ")}`);
        continue;
      }
      if (isPluginStarted(plugin.name)) continue;
      runPlugin(plugin);
      logger15.info(`${name} resumed`);
    }
  }
  function watchLandmarks() {
    syncLandmarks();
    return watchBody(() => syncLandmarks());
  }

  var landmarks_exports2 = {};
  __export(landmarks_exports2, {
    watchLandmarks: () => watchLandmarks2
  });

  var Notices_css_default = "/*\n * Bloom++, a modification for chatgpt.com\n * Copyright (c) 2026 Bloom contributors\n * SPDX-License-Identifier: GPL-3.0-or-later\n */\n\n.bloom-notice-stack {\n    position: fixed;\n    right: 1rem;\n    bottom: 1rem;\n    z-index: var(--bloom-z-overlay);\n    display: flex;\n    flex-direction: column;\n    align-items: flex-end;\n    gap: 0.5rem;\n    max-width: min(24rem, calc(100vw - 2rem));\n    pointer-events: none;\n    contain: layout style;\n}\n\n.bloom-notice-card {\n    display: flex;\n    align-items: flex-start;\n    gap: 0.625rem;\n    width: 100%;\n    padding: 0.75rem 0.75rem 0.75rem 0.875rem;\n    border-radius: 0.875rem;\n    background: var(--bloom-surface);\n    box-shadow: var(--bloom-shadow);\n    pointer-events: auto;\n    animation: bloom-notice-in 160ms ease-out;\n}\n\n.bloom-notice-clickable {\n    cursor: pointer;\n}\n\n.bloom-notice-clickable:hover {\n    background: color-mix(in srgb, var(--bloom-surface), var(--bloom-fg) 4%);\n}\n\n.bloom-notice-icon {\n    padding-top: 0.125rem;\n    color: var(--bloom-fg-2);\n}\n\n.bloom-notice-success .bloom-notice-icon {\n    color: #10a37f;\n}\n\n.bloom-notice-warning .bloom-notice-icon {\n    color: #f59e0b;\n}\n\n.bloom-notice-error .bloom-notice-icon {\n    color: var(--bloom-danger);\n}\n\n.bloom-notice-body {\n    flex: 1;\n    min-width: 0;\n}\n\n.bloom-notice-title {\n    font-weight: 500;\n    overflow-wrap: anywhere;\n}\n\n.bloom-notice-message {\n    margin-top: 0.125rem;\n    color: var(--bloom-fg-2);\n    font-size: 0.8125rem;\n    overflow-wrap: anywhere;\n    display: -webkit-box;\n    -webkit-line-clamp: 3;\n    -webkit-box-orient: vertical;\n    overflow: hidden;\n}\n\n.bloom-notice-action {\n    align-self: center;\n    padding: 0.25rem 0.75rem;\n    border-radius: 999px;\n    background: var(--bloom-fg);\n    color: var(--bloom-surface);\n    font-size: 0.8125rem;\n    font-weight: 500;\n    white-space: nowrap;\n}\n\n.bloom-notice-close {\n    display: grid;\n    place-items: center;\n    width: 1.5rem;\n    height: 1.5rem;\n    border-radius: 0.375rem;\n    color: var(--bloom-fg-3);\n}\n\n.bloom-notice-close:hover {\n    background: var(--bloom-hover);\n    color: var(--bloom-fg);\n}\n\n@keyframes bloom-notice-in {\n    from {\n        opacity: 0;\n        transform: translateY(0.5rem);\n    }\n}\n";

  var DEFAULT_DURATION_MS = 6e3;
  var MAX_NOTICES = 4;
  var TYPE_ICONS = {
    info: "info",
    success: "check",
    warning: "alert",
    error: "alert"
  };
  var cl3 = classNameFactory("bloom-notice-");
  var live = /* @__PURE__ */ new Map();
  var stack;
  function ensureStack() {
    if (!document.body || !isHydrated3(document.body)) return null;
    registerStyle("notices", Notices_css_default);
    if (stack?.isConnected) return stack;
    stack = h4("div", { class: `${cl3("stack")} bloom-root`, attrs: { "data-bloom": "notices", "role": "region", "aria-label": "Bloom++ notices", "aria-live": "polite" } });
    mountOverlay(stack);
    return stack;
  }
  function arm(notice2) {
    clearTimeout(notice2.timer);
    if (notice2.remaining <= 0) return;
    notice2.startedAt = Date.now();
    notice2.timer = setTimeout(() => closeNotice(notice2.key), notice2.remaining);
  }
  function pause(notice2) {
    if (notice2.timer === void 0) return;
    clearTimeout(notice2.timer);
    notice2.timer = void 0;
    notice2.remaining = Math.max(1, notice2.remaining - (Date.now() - notice2.startedAt));
  }
  function render2(key, options) {
    const type = options.type ?? "info";
    const close2 = h4("button", { class: cl3("close"), attrs: { "type": "button", "aria-label": "Dismiss", "data-bloom": "control" }, on: { click: (event) => {
      event.stopPropagation();
      closeNotice(key);
    } } }, icon("close"));
    const action = options.action && h4("button", { class: cl3("action"), text: options.action.label, attrs: { "type": "button", "data-bloom": "control" }, on: { click: (event) => {
      event.stopPropagation();
      options.action?.onClick();
      closeNotice(key);
    } } });
    const el = h4(
      "div",
      { class: `${cl3("card")} ${cl3(type)}`, attrs: { "role": type === "error" ? "alert" : "status", "data-bloom-notice": key } },
      h4("span", { class: cl3("icon") }, icon(TYPE_ICONS[type])),
      h4(
        "div",
        { class: cl3("body") },
        h4("div", { class: cl3("title"), text: options.title }),
        options.message && h4("div", { class: cl3("message"), text: options.message })
      ),
      action,
      close2
    );
    if (options.onClick) {
      el.classList.add(cl3("clickable"));
      el.addEventListener("click", () => {
        options.onClick?.();
        closeNotice(key);
      });
    }
    return el;
  }
  function showNotice(options) {
    const key = options.key ?? uniqueId("notice");
    const host2 = ensureStack();
    if (!host2) return key;
    const el = render2(key, options);
    const previous2 = live.get(key);
    const notice2 = { key, el, options, remaining: options.duration ?? DEFAULT_DURATION_MS, startedAt: Date.now() };
    el.addEventListener("pointerenter", () => pause(notice2));
    el.addEventListener("pointerleave", () => arm(notice2));
    if (previous2) {
      clearTimeout(previous2.timer);
      previous2.el.replaceWith(el);
    } else {
      host2.append(el);
    }
    live.set(key, notice2);
    arm(notice2);
    for (const [oldest] of [...live].slice(0, Math.max(0, live.size - MAX_NOTICES))) closeNotice(oldest);
    return key;
  }
  function closeNotice(key) {
    const notice2 = live.get(key);
    if (!notice2) return;
    live.delete(key);
    clearTimeout(notice2.timer);
    notice2.el.remove();
    notice2.options.onClose?.();
  }

  var logger16 = new Logger2("Landmarks");
  var CHECK_MS = 2e3;
  var GRACE_MS = 1e4;
  var DESKTOP_WIDTH = 1024;
  var MESSAGE = [Sel2.messageUnit, Sel2.oldMessage, Sel2.authorRole].join(", ");
  var SCOPES = {
    thread: { applies: () => !!currentConversationId2() && !!document.querySelector(MESSAGE), selectors: [Sel2.turn] },
    composer: { applies: () => isHomePath2() || isProjectHome2() || !!currentConversationId2(), selectors: [Sel2.composerInput] },
    sidebar: { applies: () => innerWidth >= DESKTOP_WIDTH, selectors: [Sel2.sidebarScroll, Sel2.rail, Sel2.oldSidebar, Sel2.oldRail] }
  };
  var REQUIRED2 = {
    BetterNavigator: ["thread"],
    BetterQuotes: ["thread"],
    MessageTimestamps: ["thread"],
    StarChats: ["thread"],
    UserQuotes: ["thread"],
    ComposerOpacity: ["composer"],
    Continue: ["composer"],
    InputHistory: ["composer"],
    PromptQueue: ["composer"],
    CustomSidebarIdentity: ["sidebar"],
    NoSidebarIdentity: ["sidebar"],
    SidebarIdentityOpacity: ["sidebar"],
    SidebarOpacity: ["sidebar"]
  };
  var missingSince = /* @__PURE__ */ new Map();
  var broken = /* @__PURE__ */ new Set();
  function checkScopes() {
    const now2 = Date.now();
    for (const [scope, { applies, selectors }] of Object.entries(SCOPES)) {
      if (!applies()) {
        missingSince.delete(scope);
        continue;
      }
      if (selectors.some((selector) => document.querySelector(selector))) {
        missingSince.delete(scope);
        broken.delete(scope);
        continue;
      }
      const since = missingSince.get(scope) ?? now2;
      missingSince.set(scope, since);
      if (now2 - since >= GRACE_MS) broken.add(scope);
    }
  }
  function report() {
    const affected = [];
    for (const [name, scopes2] of Object.entries(REQUIRED2)) {
      const plugin = plugins.get(name);
      const lost = plugin && isPluginEnabled(plugin) ? scopes2.filter((scope) => broken.has(scope)) : [];
      setPluginIssue(name, lost.length ? lost.flatMap((scope) => SCOPES[scope].selectors) : null);
      if (lost.length) affected.push(name);
    }
    if (!affected.length) return;
    const stamp2 = `${bloomVersion()}|${affected.join(",")}`;
    if (readSetting("Settings", "landmarkNotice") === stamp2) return;
    writeSetting("Settings", "landmarkNotice", stamp2);
    logger16.warn(`Page anchors missing for ${affected.join(", ")}`);
    showNotice({
      key: "landmarks",
      type: "warning",
      title: "Bloom++ can't find parts of this page",
      message: `${affected.join(", ")} may not work until Bloom++ is updated. Details are in Bloom++ settings.`,
      duration: 0
    });
  }
  function sync() {
    if (document.hidden) {
      missingSince.clear();
      return;
    }
    checkScopes();
    report();
  }
  function watchLandmarks2() {
    missingSince.clear();
    broken.clear();
    return every(sync, CHECK_MS);
  }

  var impl3 = () => pickHost(landmarks_exports2, landmarks_exports);
  var watchLandmarks3 = bridgeValue(() => impl3().watchLandmarks, watchLandmarks2);

  var logger17 = new Logger2("Bloom");
  var FLOATING_ENTRY_ID = "uspp.settingsEntry";
  var stopLandmarks;
  var host_default = definePlugin({
    name: "BloomHost",
    description: "Mounts Bloom++ UI after ChatGPT has hydrated.",
    authors: ["Bloom++"],
    tags: ["ui"],
    icon: "bloom",
    required: true,
    hidden: true,
    startAt: "HostReady" /* HostReady */,
    start() {
      const U3 = getU();
      try {
        U3?.removeSlotItem?.("floating", FLOATING_ENTRY_ID);
      } catch {
      }
      stopLandmarks?.();
      stopLandmarks = watchLandmarks3();
      watchDisabledPlugins();
      logger17.info(`Bloom++ ${bloomVersion()} ${isAppHost() ? "app host " : ""}ready`);
    },
    stop() {
      stopLandmarks?.();
      stopLandmarks = void 0;
    }
  });

  var impl4 = () => pickHost(composer_exports2, composer_exports);
  var readDraft3 = bridgeValue(() => impl4().readDraft, readDraft2);
  var writeDraft3 = bridgeValue(() => impl4().writeDraft, writeDraft2);
  var caretLine3 = bridgeValue(() => impl4().caretLine, caretLine2);
  var submitComposer3 = bridgeValue(() => impl4().submitComposer, submitComposer2);
  var composerInput3 = bridgeValue(() => impl4().composerInput, composerInput2);
  var isComposerInput3 = bridgeValue(() => impl4().isComposerInput, isComposerInput2);
  var composerForm3 = bridgeValue(() => impl4().composerForm, composerForm2);
  var stopButton3 = bridgeValue(() => impl4().stopButton, stopButton2);
  var sendButton3 = bridgeValue(() => impl4().sendButton, sendButton2);
  var isStopVisible3 = bridgeValue(() => impl4().isStopVisible, isStopVisible2);

  var network_exports2 = {};
  __export(network_exports2, {
    HARVEST_GRACE_MS: () => HARVEST_GRACE_MS,
    HARVEST_SETTLE_MS: () => HARVEST_SETTLE_MS,
    activeGenerateCount: () => activeGenerateCount2,
    conversationData: () => conversationData2,
    conversationKey: () => conversationKey,
    conversationKeys: () => conversationKeys,
    harvestSettled: () => harvestSettled2,
    network: () => network2
  });

  var sidebar_exports2 = {};
  __export(sidebar_exports2, {
    accountMenu: () => accountMenu2,
    conversationLinks: () => conversationLinks2,
    markIdentity: () => markIdentity,
    openConversation: () => openConversation2,
    openHome: () => openHome2,
    profileChips: () => profileChips2,
    projectName: () => projectName2,
    sidebarMounts: () => sidebarMounts2,
    sidebarTitle: () => sidebarTitle2,
    textLeaves: () => textLeaves
  });

  var sidebar_exports = {};
  __export(sidebar_exports, {
    accountMenu: () => accountMenu,
    conversationLinks: () => conversationLinks,
    expandedFooters: () => expandedFooters,
    markIdentity: () => markIdentity,
    openConversation: () => openConversation,
    openHome: () => openHome,
    profileChips: () => profileChips,
    projectName: () => projectName,
    sidebarMounts: () => sidebarMounts,
    sidebarTitle: () => sidebarTitle,
    textLeaves: () => textLeaves
  });
  var PLAN = /^(?:free|plus|pro|team|business|enterprise|go|edu|免费版|免费)(?:\s+plan)?$/i;
  var EMAIL = /\S+@\S+\.\S+/;
  var INITIALS_MAX = 3;
  var PROJECT_PATH = /^\/g\/(g-p-[^/]+)\//;
  var PROJECT_SLUG_PREFIX = /^g-p-[0-9a-f]+-?/i;
  var isScreenReaderOnly = (el) => !!el.closest(".sr-only");
  var hasMenuButton = (el) => !!el?.querySelector(Sel2.menuButton);
  function expandedFooters() {
    return [...document.querySelectorAll(Sel2.sidebarScroll)].map((scroll) => [scroll.nextElementSibling, scroll.parentElement?.nextElementSibling].find(hasMenuButton)).filter((footer) => footer != null);
  }
  function sidebarMounts() {
    const profiles = [...document.querySelectorAll(Sel2.oldProfile)];
    if (profiles.length) {
      return profiles.map((button2) => {
        const anchor = button2.parentElement?.children.length === 1 ? button2.parentElement : button2;
        return { kind: "profile", anchor, insert: (node) => anchor.before(node) };
      });
    }
    const mounts = expandedFooters().map((footer) => ({ kind: "expanded", anchor: footer, insert: (node) => footer.prepend(node) }));
    for (const rail of document.querySelectorAll(Sel2.rail)) {
      const row3 = [...rail.children].find(hasMenuButton);
      if (row3) mounts.push({ kind: "rail", anchor: row3, insert: (node) => row3.before(node) });
    }
    return mounts;
  }
  var hasContent = (el) => !el.closest("[data-bloom]") && (!!el.querySelector("img, [class*=rounded-full]") || textLeaves(el).some((leaf) => !isScreenReaderOnly(leaf)));
  var chipBeside = (button2) => [...button2.parentElement?.children ?? []].find((el) => el !== button2 && el instanceof HTMLElement && hasContent(el)) ?? null;
  function profileButtons() {
    const old = [...document.querySelectorAll(Sel2.oldProfile)];
    if (old.length) return old;
    const footers = [...expandedFooters(), ...[...document.querySelectorAll(Sel2.rail)].map((rail) => [...rail.children].findLast(hasMenuButton))];
    return footers.map((footer) => [...footer?.querySelectorAll(Sel2.menuButton) ?? []].findLast((button2) => hasContent(button2) || chipBeside(button2))).filter((button2) => button2 != null);
  }
  var profileChips = () => profileButtons().map((button2) => hasContent(button2) ? button2 : chipBeside(button2)).filter((chip) => chip != null);
  function textLeaves(root4) {
    return [...root4.querySelectorAll("*")].filter((el) => !el.children.length && !el.closest("[data-bloom]") && !!normalizeText(el.textContent ?? "") && !(el instanceof SVGElement));
  }
  var isRoundish = (el) => {
    if (/rounded-full/.test(el.getAttribute("class") ?? "")) return true;
    if (!el.clientWidth) return false;
    const { borderRadius } = getComputedStyle(el);
    return borderRadius.includes("%") || Number.parseFloat(borderRadius) >= el.clientWidth / 2;
  };
  function setMark(root4, name, el) {
    for (const stale of root4.querySelectorAll(`[${name}]`)) if (stale !== el) stale.removeAttribute(name);
    if (el && !el.hasAttribute(name)) el.setAttribute(name, "");
  }
  function initialsCircle(leaf, root4) {
    if (normalizeText(leaf.textContent ?? "").length > INITIALS_MAX) return null;
    const button2 = leaf.closest("button");
    for (let el = leaf; el && el !== root4 && el !== button2; el = el.parentElement) if (isRoundish(el)) return el;
    return null;
  }
  function markIdentity(root4, prefix) {
    if (!root4.hasAttribute(`data-bloom-${prefix}`)) root4.setAttribute(`data-bloom-${prefix}`, "");
    const image = root4.querySelector("img:not([data-bloom] img)");
    const leaves = textLeaves(root4);
    const initials = image ? null : leaves.map((leaf) => initialsCircle(leaf, root4)).find((el) => el != null);
    const round = image?.closest("[class*=rounded-full]");
    const avatar = (round && round !== root4 && root4.contains(round) ? round : image ?? initials) ?? root4.querySelector("[class*=rounded-full]:not([data-bloom] *)");
    setMark(root4, `data-bloom-${prefix}-avatar`, avatar);
    const text = leaves.filter((leaf) => !avatar?.contains(leaf) && !isScreenReaderOnly(leaf));
    const plan = text.find((leaf) => PLAN.test(normalizeText(leaf.textContent ?? "")));
    const email = text.find((leaf) => EMAIL.test(leaf.textContent ?? ""));
    setMark(root4, `data-bloom-${prefix}-plan`, plan);
    setMark(root4, `data-bloom-${prefix}-email`, email);
    setMark(root4, `data-bloom-${prefix}-name`, text.find((leaf) => leaf !== plan && leaf !== email));
  }
  function openedMenu(button2) {
    const id = button2.getAttribute("aria-expanded") === "true" && button2.getAttribute("aria-controls");
    const menu = id ? document.getElementById(id) : null;
    return menu?.matches('[role="menu"]') ? menu : null;
  }
  function accountMenu() {
    return profileButtons().map(openedMenu).find((menu) => menu != null) ?? [...document.querySelectorAll('[role="menu"]')].find((menu) => !menu.closest("[data-bloom]") && (EMAIL.test(menu.textContent ?? "") || menu.querySelector('[data-testid*="log-out" i], [data-testid*="logout" i]'))) ?? null;
  }
  var conversationLinks = (id) => [...document.querySelectorAll(Sel2.conversationLink)].filter((link) => !link.closest("[data-bloom]") && sameConversationId2(conversationIdFromHref2(link.href), id));
  function sidebarTitle(id) {
    const link = conversationLinks(id).find((a3) => normalizeText(a3.textContent ?? ""));
    return link ? normalizeText(link.textContent ?? "") : null;
  }
  var HOME_SELECTORS = [
    '[data-testid="create-new-chat-button"]',
    '[aria-label="New chat" i]',
    '[aria-label="新聊天"]',
    '[data-sidebar-destination="builtin:home"]'
  ].join(", ");
  var PROJECT_NEW_CHAT = /start new chat in/i;
  var NEW_CHAT_LABEL = /^(?:new chat|新聊天)$/i;
  function officialHomeControls() {
    const seen2 = /* @__PURE__ */ new Set();
    const out = [];
    const add = (el) => {
      if (!el || seen2.has(el) || el.closest("[data-bloom], [data-app-action-sidebar-project-row]")) return;
      const label = `${el.getAttribute("aria-label") ?? ""} ${el.textContent ?? ""}`;
      if (PROJECT_NEW_CHAT.test(label)) return;
      seen2.add(el);
      out.push(el);
    };
    for (const el of document.querySelectorAll(HOME_SELECTORS)) add(el);
    for (const el of document.querySelectorAll("nav a[href], a[href='/']")) {
      try {
        const url = new URL(el.href, location.origin);
        if (url.origin === location.origin && url.pathname === "/") add(el);
      } catch {
      }
    }
    for (const el of document.querySelectorAll("button, [role='button']")) {
      if (NEW_CHAT_LABEL.test(normalizeText(el.textContent ?? ""))) add(el);
    }
    const visible2 = out.filter(isVisible);
    return visible2.length ? visible2 : out;
  }
  var bareConversationId3 = (value) => value.replace(/^local:/, "").split(":").at(-1) ?? value;
  function openConversation(id) {
    const link = conversationLinks(id)[0];
    if (link) {
      link.click();
      return true;
    }
    if (isAppProtocol()) return false;
    location.assign(`/c/${bareConversationId3(id)}`);
    return true;
  }
  function openHome() {
    const control = officialHomeControls()[0];
    if (control) {
      control.click();
      return true;
    }
    if (isAppProtocol()) return false;
    location.assign("/");
    return true;
  }
  function projectName(href) {
    const slug = new URL(href, location.origin).pathname.match(PROJECT_PATH)?.[1];
    if (!slug) return null;
    const link = [...document.querySelectorAll(`a[href*="/g/${CSS.escape(slug)}"]`)].find((a3) => !conversationIdFromHref2(a3.href) && normalizeText(a3.textContent ?? ""));
    return link ? normalizeText(link.textContent ?? "") : slug.replace(PROJECT_SLUG_PREFIX, "").replaceAll("-", " ") || null;
  }

  var rails = () => queryAll(Sel.rail).filter(isVisible);
  function conversationPanels() {
    const panels = queryAll(Sel.conversationSidebar).filter(isVisible);
    const sidebar = panels.find((el) => el.id === "app-shell-sidebar");
    if (sidebar) return [sidebar];
    return panels[0] ? [panels[0]] : [];
  }
  function profileButton(root4) {
    return queryVisible(Sel.profile, root4) ?? [...root4.querySelectorAll(Sel.menuButton)].findLast(isVisible) ?? null;
  }
  function profileSlot(root4, profile) {
    const slot = [...root4.children].find((el) => el instanceof HTMLElement && el !== profile && el.contains(profile));
    return slot ?? profile;
  }
  function railMounts() {
    return rails().flatMap((rail) => {
      const profile = profileButton(rail);
      if (!profile) return [{ kind: "rail", anchor: rail, insert: (node) => rail.append(node) }];
      const host2 = profileSlot(rail, profile);
      return [{
        kind: "rail",
        anchor: host2,
        insert: (node) => {
          if (host2.parentElement === rail) {
            if (node.parentElement !== rail || node.nextElementSibling !== host2) host2.before(node);
            watchRailStack(node, host2);
            return;
          }
          if (node.parentElement !== rail) rail.append(node);
        }
      }];
    });
  }
  function conversationMounts() {
    return conversationPanels().flatMap((panel3) => {
      const profile = profileButton(panel3);
      if (!profile) return [];
      const host2 = profileSlot(panel3, profile);
      return [{
        kind: "expanded",
        anchor: host2,
        insert: (node) => {
          if (host2.parentElement === panel3) {
            if (node.parentElement !== panel3 || node.nextElementSibling !== host2) host2.before(node);
            return;
          }
          if (node.nextElementSibling !== host2 || node.parentElement !== host2.parentElement) host2.before(node);
        }
      }];
    });
  }
  var railStackObservers = /* @__PURE__ */ new WeakMap();
  function placeRailEntry(node, host2) {
    const height = host2.offsetHeight;
    if (height > 0) node.style.bottom = `${height}px`;
    else node.style.removeProperty("bottom");
  }
  function watchRailStack(node, host2) {
    placeRailEntry(node, host2);
    if (typeof ResizeObserver === "undefined" || railStackObservers.has(host2)) return;
    const observer = new ResizeObserver(() => {
      const entry2 = host2.previousElementSibling;
      if (entry2 instanceof HTMLElement && entry2.matches("[data-bloom=entry]")) placeRailEntry(entry2, host2);
    });
    railStackObservers.set(host2, observer);
    observer.observe(host2);
  }
  function sidebarMounts2() {
    const onRail = railMounts();
    return onRail.length ? onRail : conversationMounts();
  }
  var profileChips2 = () => {
    const onRail = rails().map(profileButton).filter((button2) => button2 != null);
    if (onRail.length) return onRail;
    return conversationPanels().map(profileButton).filter((button2) => button2 != null);
  };
  function openedMenu2(button2) {
    const id = button2.getAttribute("aria-expanded") === "true" && button2.getAttribute("aria-controls");
    const menu = id ? document.getElementById(id) : null;
    return menu?.matches('[role="menu"]') ? menu : null;
  }
  function accountMenu2() {
    return profileChips2().map(openedMenu2).find((menu) => menu != null) ?? queryAll('[role="menu"]').find((menu) => !menu.closest("[data-bloom]") && /log ?out|sign out|退出/i.test(menu.textContent ?? "")) ?? null;
  }
  var conversationLinks2 = (id) => queryAll(Sel.threadRow).filter((row3) => sameConversationId(row3.getAttribute("data-app-action-sidebar-thread-id"), id));
  function sidebarTitle2(id) {
    const row3 = conversationLinks2(id)[0];
    const title = row3?.getAttribute("data-app-action-sidebar-thread-title") ?? normalizeText(row3?.textContent ?? "");
    return title || null;
  }
  var SHOW_SIDEBAR = [
    'button[aria-label="Show sidebar" i]',
    'button[aria-label="Open sidebar" i]',
    'button[aria-label="显示侧栏" i]',
    'button[aria-label="打开侧栏" i]',
    'button[aria-label="顯示側欄" i]',
    'button[aria-label="打開側欄" i]'
  ].join(", ");
  var HOME_SELECTORS2 = [
    '[data-testid="create-new-chat-button"]',
    '[aria-label="New chat" i]',
    '[aria-label="新聊天"]',
    '[data-sidebar-destination="builtin:home"]'
  ].join(", ");
  var PROJECT_NEW_CHAT2 = /start new chat in/i;
  var NEW_CHAT_LABEL2 = /^(?:new chat|新聊天)$/i;
  var pendingNav = null;
  function cancelPendingNav() {
    if (!pendingNav) return;
    pendingNav.observer.disconnect();
    clearTimeout(pendingNav.timeout);
    pendingNav = null;
  }
  function clickIfPresent(el) {
    if (!el) return false;
    el.click();
    return true;
  }
  function revealSidebar() {
    const button2 = queryAll(SHOW_SIDEBAR).find((el) => !el.closest("[data-bloom]"));
    return clickIfPresent(button2);
  }
  function isHardNavAnchor(el) {
    if (!(el instanceof HTMLAnchorElement)) return false;
    try {
      const url = new URL(el.href, location.origin);
      if (url.origin !== location.origin) return false;
      return url.pathname === "/" || url.pathname === "/index.html" || url.pathname.startsWith("/c/");
    } catch {
      return false;
    }
  }
  function officialHomeControls2() {
    const seen2 = /* @__PURE__ */ new Set();
    const out = [];
    const add = (el) => {
      if (!el || seen2.has(el) || el.closest("[data-bloom], [data-app-action-sidebar-project-row]")) return;
      if (isHardNavAnchor(el)) return;
      const label = `${el.getAttribute("aria-label") ?? ""} ${el.textContent ?? ""}`;
      if (PROJECT_NEW_CHAT2.test(label)) return;
      seen2.add(el);
      out.push(el);
    };
    for (const el of queryAll(HOME_SELECTORS2)) add(el);
    for (const el of queryAll("button, [role='button']")) {
      if (NEW_CHAT_LABEL2.test(normalizeText(el.textContent ?? ""))) add(el);
    }
    const visible2 = out.filter(isVisible);
    return visible2.length ? visible2 : out;
  }
  function whenAvailable(tryOpen, ms = 2e3) {
    if (tryOpen()) return true;
    cancelPendingNav();
    const observer = new MutationObserver(() => {
      if (tryOpen()) cancelPendingNav();
    });
    if (document.body) {
      observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["data-app-action-sidebar-thread-id", "data-sidebar-destination", "aria-label"]
      });
    }
    pendingNav = { observer, timeout: window.setTimeout(cancelPendingNav, ms) };
    return false;
  }
  function openConversation2(id) {
    const tryOpen = () => clickIfPresent(conversationLinks2(id)[0]);
    if (tryOpen()) {
      cancelPendingNav();
      return true;
    }
    revealSidebar();
    if (tryOpen()) {
      cancelPendingNav();
      return true;
    }
    return whenAvailable(tryOpen);
  }
  function openHome2() {
    const tryOpen = () => clickIfPresent(officialHomeControls2()[0]);
    if (tryOpen()) {
      cancelPendingNav();
      return true;
    }
    revealSidebar();
    if (tryOpen()) {
      cancelPendingNav();
      return true;
    }
    return whenAvailable(tryOpen);
  }
  function projectName2(_href) {
    return null;
  }

  var thread_exports2 = {};
  __export(thread_exports2, {
    chainSummary: () => chainSummary2,
    hasThreadShell: () => hasThreadShell2,
    isReversedScroller: () => isReversedScroller2,
    isRole: () => isRole2,
    listTurns: () => listTurns2,
    outerMessageUnits: () => outerMessageUnits2,
    pageConversationKey: () => pageConversationKey2,
    searchUnitRole: () => searchUnitRole2,
    threadRoot: () => threadRoot2,
    threadScroller: () => threadScroller2,
    turnSummary: () => turnSummary2,
    unitMessageIds: () => unitMessageIds2
  });
  var ROLE_ATTRS2 = ["data-turn", "data-message-author-role", "data-conversation-role"];
  var UNIT_ROLE2 = /:(user|assistant)$/;
  var MESSAGE_UNIT2 = `${Sel.messageUnit}, ${Sel.oldMessage}`;
  var isRole2 = (value) => value === "user" || value === "assistant";
  var hasTimeline2 = () => !!document.querySelector(Sel.timelineScroll);
  var hasThreadShell2 = () => !!visible(Sel.timelineScroll);
  var pageConversationKey2 = () => currentConversationId() ?? "";
  var threadRoot2 = () => hasTimeline2() ? visible(Sel.timelineScroll) : document;
  function threadScroller2() {
    if (hasTimeline2()) return visible(Sel.timelineScroll);
    const turn = document.querySelector(Sel.turn);
    for (let el = turn?.parentElement; el; el = el.parentElement) {
      const { overflowY } = getComputedStyle(el);
      if ((overflowY === "auto" || overflowY === "scroll") && el.scrollHeight > el.clientHeight) return el;
    }
    return document.scrollingElement;
  }
  var searchUnitRole2 = (unit) => {
    const fromKey = (unit.getAttribute("data-chatgpt-search-unit-key") ?? unit.getAttribute("data-content-search-unit-key"))?.match(UNIT_ROLE2)?.[1];
    if (isRole2(fromKey)) return fromKey;
    const fromAttr = unit.getAttribute("data-conversation-role") ?? unit.getAttribute("data-message-author-role") ?? unit.closest("[data-conversation-role], [data-message-author-role]")?.getAttribute("data-conversation-role") ?? unit.closest("[data-conversation-role], [data-message-author-role]")?.getAttribute("data-message-author-role");
    if (isRole2(fromAttr)) return fromAttr;
    const hasUser = unit.matches(Sel.userBubble) || !!unit.querySelector(Sel.userBubble);
    const hasAssistant = unit.matches(Sel.assistantReply) || unit.matches(Sel.assistantMarkdown) || !!unit.querySelector(`${Sel.assistantReply}, ${Sel.assistantMarkdown}`);
    if (hasUser && !hasAssistant) return "user";
    if (hasAssistant && !hasUser) return "assistant";
    return null;
  };
  var roleUnits2 = (root4) => {
    const search2 = [...root4.querySelectorAll(Sel.searchUnit)].filter((unit) => searchUnitRole2(unit) && !unit.parentElement?.closest(Sel.searchUnit));
    if (search2.length) return search2;
    const bubbles = [
      ...root4.querySelectorAll(`${Sel.userBubble}, ${Sel.assistantReply}`)
    ].filter((unit) => searchUnitRole2(unit) && !unit.parentElement?.closest(`${Sel.userBubble}, ${Sel.assistantReply}`));
    return bubbles;
  };
  var ownMessageIds2 = (el) => {
    const raw2 = el.getAttribute("data-chatgpt-search-message-ids") ?? el.getAttribute("data-message-id") ?? el.getAttribute("data-history-message-id") ?? el.getAttribute("data-response-annotation-target") ?? el.getAttribute("data-response-update-item");
    if (raw2) return raw2.split(/\s+/).filter(Boolean);
    const fromUnit = el.getAttribute("data-content-search-unit-key")?.split(":").at(-1);
    return fromUnit ? [fromUnit] : [];
  };
  function unitMessageIds2(unit) {
    const own = ownMessageIds2(unit);
    if (own.length) return own;
    const nested = [...new Set([...unit.querySelectorAll(MESSAGE_UNIT2)].flatMap(ownMessageIds2))];
    if (nested.length) return nested;
    const host2 = unit.closest("[data-turn-key]");
    const key = host2?.getAttribute("data-turn-key")?.replace(/^history-content:/, "");
    if (!key || searchUnitRole2(unit) !== "user") return [];
    const siblings = host2 ? [...host2.querySelectorAll(Sel.userBubble)].filter((el) => searchUnitRole2(el) === "user" && !el.parentElement?.closest(Sel.userBubble) && el.closest("[data-turn-key]") === host2) : [];
    const index = siblings.indexOf(unit);
    return index > 0 ? [`${key}#${index}`] : [key];
  }
  function outerMessageUnits2(root4 = threadRoot2()) {
    if (!root4) return [];
    const units = roleUnits2(root4);
    return units.length ? units : [...root4.querySelectorAll(MESSAGE_UNIT2)].filter((unit) => !unit.parentElement?.closest(MESSAGE_UNIT2));
  }
  function chainRole2(ids, chain) {
    for (let i3 = ids.length - 1; i3 >= 0; i3--) {
      const found = chain.find((message) => message.id === ids[i3]);
      if (found) return found.role;
    }
    return null;
  }
  function domRole2(el) {
    for (const attr of ROLE_ATTRS2) {
      const value = el.getAttribute(attr) ?? el.querySelector(`[${attr}]`)?.getAttribute(attr);
      if (isRole2(value)) return value;
    }
    if (el.querySelector(Sel.markdown) || el.querySelector(Sel.generatedImage)) return "assistant";
    return null;
  }
  var isOuterTurn2 = (el) => !el.parentElement?.closest(Sel.turn);
  function listTurns2() {
    const chain = conversationData2(currentConversationId())?.chain ?? [];
    const parts = [...threadRoot2()?.querySelectorAll(Sel.turn) ?? []].filter(isOuterTurn2).flatMap((el) => {
      const units = roleUnits2(el);
      const pieces = units.length ? units.map((unit) => ({ el: unit, known: searchUnitRole2(unit) })) : [{ el, known: null }];
      if (units.length && !pieces.some((piece) => piece.known === "assistant")) {
        const outside2 = (node) => !units.some((unit) => unit.contains(node)) && normalizeText(node.textContent ?? "");
        const title = [...el.querySelectorAll(Sel.assistantMarkdown)].find((node) => outside2(node) && !STATUS_LINE2.test(normalizeText(node.textContent ?? "")));
        const activity = [...el.querySelectorAll(Sel.activityHeader)].findLast(outside2);
        const assistant = title ?? activity;
        if (assistant) pieces.push({ el: assistant, known: "assistant" });
      }
      return pieces;
    });
    return parts.map(({ el, known: known2 }, index) => {
      const messageIds = known2 ? unitMessageIds2(el) : outerMessageUnits2(el).flatMap(unitMessageIds2);
      const role = known2 ?? domRole2(el) ?? chainRole2(messageIds, chain) ?? (index % 2 ? "assistant" : "user");
      const host2 = el.closest(Sel.turn) ?? el;
      const activityBusy = !el.closest(Sel.searchUnit) && !!host2.querySelector(Sel.turnBusy);
      const streaming = role === "assistant" && (el.matches(Sel.turnBusy) || !!el.querySelector(Sel.turnBusy) || activityBusy);
      return { el, role, messageIds, streaming };
    });
  }
  var NOT_CONTENT2 = "[data-bloom], .sr-only";
  var SKIP_LINE2 = /^(?:\d+\s+sources?|web search|searched|thought for|worked for|reasoned|thinking)\b/i;
  var STATUS_LINE2 = /^(?:analyzed|analyzing|analysis paused|analysis errored|analysis error)$/i;
  var summaries2 = /* @__PURE__ */ new WeakMap();
  function turnSummary2(turn) {
    const scope = turn.el.closest(Sel.turn) ?? turn.el;
    const length = scope.textContent?.length ?? 0;
    const cached = summaries2.get(turn.el);
    if (cached?.length === length) return cached.summary;
    const summary = computeSummary2(turn);
    summaries2.set(turn.el, { length, summary });
    return summary;
  }
  function groupTitles2(scope) {
    const seen2 = /* @__PURE__ */ new Set();
    const titles = [];
    for (const node of scope.querySelectorAll(Sel.assistantMarkdown)) {
      if (node.closest(Sel.searchUnit)) continue;
      const text = normalizeText(node.textContent ?? "");
      if (!text || STATUS_LINE2.test(text) || SKIP_LINE2.test(text) || seen2.has(text)) continue;
      seen2.add(text);
      titles.push(text);
    }
    return titles;
  }
  function computeSummary2(turn) {
    const images = turn.el.querySelectorAll(Sel.generatedImage).length;
    if (turn.role === "assistant" && images) return images > 1 ? `Image ×${images}` : "Image";
    const scope = turn.el.closest(Sel.turn);
    if (turn.role === "assistant" && scope && turn.el.matches(Sel.assistantMarkdown) && !turn.el.closest(Sel.searchUnit)) {
      const titles = groupTitles2(scope);
      if (titles.length) return titles.join(" · ");
    }
    const body = turn.el.querySelector(turn.role === "assistant" ? `${Sel.markdown}, ${Sel.assistantMarkdown}` : Sel.userBody) ?? turn.el;
    const extras = [...body.querySelectorAll(NOT_CONTENT2)].map((el) => normalizeText(el.textContent ?? "")).filter(Boolean);
    const text = extras.reduce((rest, extra) => rest.replace(extra, "\n"), body.innerText || body.textContent || "");
    const lines = text.split("\n").map(normalizeText).filter((line) => line && !SKIP_LINE2.test(line) && !STATUS_LINE2.test(line));
    if (lines.length) return lines.join(" ");
    if (turn.role === "assistant" && scope) {
      const titles = groupTitles2(scope);
      if (titles.length) return titles.join(" · ");
    }
    const status = text.split("\n").map(normalizeText).filter((line) => STATUS_LINE2.test(line));
    if (status.length) return status.at(-1) ?? "";
    return turn.role === "user" && turn.el.querySelector("img, a[download], [data-testid*=file]") ? "File" : "";
  }
  function chainSummary2(message) {
    if (message.text) return normalizeText(message.text);
    if (message.imageCount) return message.imageCount > 1 ? `Image ×${message.imageCount}` : "Image";
    return message.hasFiles ? "File" : "";
  }
  var isReversedScroller2 = (scroller) => scroller.matches(Sel.timelineScroll) && getComputedStyle(scroller).flexDirection === "column-reverse";

  var logger18 = new Logger2("AppNetwork");
  var network2 = createEmitter();
  var conversations2 = /* @__PURE__ */ new Map();
  var signatures = /* @__PURE__ */ new Map();
  var grownAt = /* @__PURE__ */ new Map();
  var grownLen = /* @__PURE__ */ new Map();
  var sourceLen = /* @__PURE__ */ new Map();
  var firstAt = /* @__PURE__ */ new Map();
  var pendingUnlabeled = /* @__PURE__ */ new Map();
  var fiberSeen = /* @__PURE__ */ new Set();
  var frozen = /* @__PURE__ */ new Set();
  var HARVEST_SETTLE_MS = 800;
  var HARVEST_GRACE_MS = 6e3;
  var HARVEST_TICK_MS = 200;
  var SENT_DEPTH = 3;
  var TIME_TEXT = /\d{1,2}:\d{2}/;
  var sentTimes = /* @__PURE__ */ new WeakMap();
  var stopHarvestTick;
  var activeGenerateCount2 = () => 0;
  var isChatRole2 = (value) => value === "user" || value === "assistant";
  function conversationKeys(id) {
    const bare = id.replace(/^local:/, "");
    return [.../* @__PURE__ */ new Set([id, bare, `local:${bare}`])];
  }
  function conversationEntry2(id) {
    const keys = conversationKeys(id);
    for (const key of keys) {
      const found = conversations2.get(key);
      if (found) return found;
    }
    const entry2 = { id: keys[0] ?? id, title: null, chain: [], times: /* @__PURE__ */ new Map() };
    for (const key of keys) conversations2.set(key, entry2);
    return entry2;
  }
  function conversationKey(id) {
    return conversationKeys(id)[0] ?? id;
  }
  function harvestSettled2(id) {
    if (!id) return false;
    const key = conversationKey(id);
    if (!fiberSeen.has(key)) return false;
    const started4 = firstAt.get(key);
    if (started4 == null || Date.now() - started4 < HARVEST_GRACE_MS) return false;
    if (frozen.has(key)) return true;
    const grown = grownAt.get(key);
    if (grown == null || Date.now() - grown < HARVEST_SETTLE_MS) return false;
    frozen.add(key);
    return true;
  }
  function watchHarvest() {
    if (stopHarvestTick) return;
    stopHarvestTick = every(() => {
      const id = currentConversationId();
      if (!id) return;
      const key = conversationKey(id);
      if (frozen.has(key) && Date.now() - (firstAt.get(key) ?? 0) >= HARVEST_GRACE_MS) return;
      harvestFiber(id);
    }, HARVEST_TICK_MS);
  }
  function pendingOf(key) {
    let pending3 = pendingUnlabeled.get(key);
    if (!pending3) {
      pending3 = /* @__PURE__ */ new Set();
      pendingUnlabeled.set(key, pending3);
    }
    return pending3;
  }
  function noteFiber(entry2, harvested) {
    const key = conversationKey(entry2.id);
    fiberSeen.add(key);
    if (!firstAt.has(key)) firstAt.set(key, Date.now());
    const { length } = entry2.chain;
    if (length > (grownLen.get(key) ?? 0)) {
      grownLen.set(key, length);
      grownAt.set(key, Date.now());
      frozen.delete(key);
    }
    if (harvested > (sourceLen.get(key) ?? 0)) {
      sourceLen.set(key, harvested);
      if (!frozen.has(key)) grownAt.set(key, Date.now());
    }
    if (!grownAt.has(key)) grownAt.set(key, Date.now());
  }
  function conversationData2(id) {
    if (!id) return null;
    watchHarvest();
    harvestFiber(id);
    const keys = conversationKeys(id);
    return keys.map((key) => conversations2.get(key)).find((entry2) => entry2 && (entry2.chain.length || entry2.title)) ?? conversations2.get(keys[0] ?? id) ?? null;
  }
  function messageOf(id, role, text, createTime = null) {
    return { id, role, createTime, text: normalizeText(text), hasFiles: false, imageCount: 0 };
  }
  function mergeMessage(entry2, incoming) {
    const existing = entry2.chain.find((item) => item.id === incoming.id);
    if (existing) {
      if (incoming.text) existing.text = incoming.text;
      if (incoming.createTime != null) existing.createTime = incoming.createTime;
      return;
    }
    const same = entry2.chain.find((item) => item.role === incoming.role && item.text && item.text === incoming.text);
    if (same) {
      if (!entry2.times.has(incoming.id) && incoming.createTime != null) entry2.times.set(incoming.id, incoming.createTime);
      return;
    }
    entry2.chain.push(incoming);
  }
  function publish(entry2) {
    const signature3 = entry2.chain.map((item) => `${item.id}	${item.role}	${item.text}`).join("\n");
    if (signatures.get(entry2.id) === signature3) return;
    signatures.set(entry2.id, signature3);
    network2.emit("conversation", entry2);
  }
  function callText(value) {
    if (typeof value === "function") {
      try {
        return normalizeText(String(value() ?? ""));
      } catch (e3) {
        logger18.warn("Turn label failed", e3);
        return "";
      }
    }
    return typeof value === "string" ? normalizeText(value) : "";
  }
  function previewText(value) {
    if (typeof value !== "function") return "";
    try {
      const preview = value();
      if (typeof preview === "string") return normalizeText(preview);
      if (isRecord(preview) && typeof preview.response === "string") return normalizeText(preview.response);
      return "";
    } catch (e3) {
      logger18.warn("Turn preview failed", e3);
      return "";
    }
  }
  function reactFiber(el) {
    const key = Object.keys(el).find((name) => name.startsWith("__reactFiber$") || name.startsWith("__reactInternalInstance$"));
    return key ? el[key] ?? null : null;
  }
  function sentAt(el) {
    if (!el) return null;
    const cached = sentTimes.get(el);
    if (cached) return cached;
    for (const span2 of el.querySelectorAll("span")) {
      if (span2.childElementCount || !TIME_TEXT.test(span2.textContent ?? "")) continue;
      for (let fiber = reactFiber(span2), depth = 0; fiber && depth < SENT_DEPTH; fiber = fiber.return, depth++) {
        const sent = isRecord(fiber.memoizedProps) ? fiber.memoizedProps.sentAtMs : null;
        if (typeof sent !== "number") continue;
        sentTimes.set(el, sent);
        return sent;
      }
    }
    return null;
  }
  function harvestTimes(entry2, host2) {
    for (const el of host2.querySelectorAll(Sel.turn)) {
      const turnId = el.getAttribute("data-turn-key")?.replace(/^.*turn:/, "");
      if (!turnId) continue;
      const asked = sentAt(el.querySelector(Sel.userBubble));
      const replied = sentAt([...el.querySelectorAll(Sel.assistantSentTime)].at(-1));
      if (asked) entry2.times.set(`turn:${turnId}`, asked);
      if (replied) entry2.times.set(`${turnId}:assistant`, replied);
      for (const unit of el.querySelectorAll(Sel.searchUnit)) {
        const time2 = searchUnitRole2(unit) === "user" ? asked : replied;
        if (time2) for (const messageId of unitMessageIds2(unit)) entry2.times.set(messageId, time2);
      }
      if (!replied) continue;
      for (const reply of el.querySelectorAll(Sel.assistantReply)) entry2.times.set(reply.getAttribute("data-response-annotation-target"), replied);
    }
  }
  function collectFiberTurns(root4, depth, items2, entries5) {
    if (!root4 || depth > 24) return;
    const props = (isRecord(root4.memoizedProps) ? root4.memoizedProps : null) ?? (isRecord(root4.pendingProps) ? root4.pendingProps : null);
    if (props) {
      if (Array.isArray(props.items) && isRecord(props.items[0]) && typeof props.items[0].turnKey === "string") {
        const next = props.items.filter(isRecord);
        if (next.length > items2.length) {
          items2.length = 0;
          items2.push(...next);
        }
      }
      if (Array.isArray(props.entries) && isRecord(props.entries[0]) && typeof (props.entries[0].historyEntityKey ?? props.entries[0].turnId) === "string") {
        const next = props.entries.filter(isRecord);
        if (next.length > entries5.length) {
          entries5.length = 0;
          entries5.push(...next);
        }
      }
    }
    collectFiberTurns(root4.child ?? null, depth + 1, items2, entries5);
    collectFiberTurns(root4.sibling ?? null, depth, items2, entries5);
  }
  function itemFor(items2, entry2) {
    const turnId = typeof entry2.turnId === "string" ? entry2.turnId : "";
    const turnKey = typeof entry2.turnKey === "string" ? entry2.turnKey : "";
    return items2.find((item) => {
      const key = typeof item.turnKey === "string" ? item.turnKey : "";
      return !!key && (turnId === key || turnKey.endsWith(key) || turnKey.includes(key));
    }) ?? null;
  }
  function sameConversation(id, other) {
    return conversationKeys(id).some((key) => conversationKeys(other).includes(key));
  }
  function aliases(id) {
    const bare = id.replace(/^history-content:/, "").replace(/^turn:/, "").replace(/:assistant$/, "");
    if (!bare) return [];
    return [.../* @__PURE__ */ new Set([id, bare, `turn:${bare}`, `${bare}:assistant`, `local:${bare}`])];
  }
  function paneTurnIds(host2) {
    const ids = /* @__PURE__ */ new Set();
    for (const el of host2.querySelectorAll("[data-turn-key], [data-response-annotation-target], [data-response-update-item], [data-chatgpt-search-message-ids], [data-history-message-id], [data-content-search-unit-key]")) {
      const unitKey = el.getAttribute("data-content-search-unit-key");
      for (const value of [
        el.getAttribute("data-turn-key"),
        el.getAttribute("data-response-annotation-target"),
        el.getAttribute("data-response-update-item"),
        el.getAttribute("data-history-message-id"),
        el.getAttribute("data-message-id"),
        ...(el.getAttribute("data-chatgpt-search-message-ids") ?? "").split(/\s+/),
        unitKey?.split(":").at(-1)
      ]) {
        if (value) for (const alias of aliases(value)) ids.add(alias);
      }
    }
    return ids;
  }
  function chainIds(entry2) {
    const ids = /* @__PURE__ */ new Set();
    for (const item of entry2.chain) for (const alias of aliases(item.id)) ids.add(alias);
    return ids;
  }
  function paneIdOf(host2) {
    return host2.getAttribute("data-response-annotation-conversation") ?? host2.querySelector("[data-response-annotation-conversation]")?.getAttribute("data-response-annotation-conversation") ?? null;
  }
  function harvestHosts() {
    return [...document.querySelectorAll(`${Sel.conversationTarget}, ${Sel.timelineScroll}`)].filter(isVisible);
  }
  var pickSource = (items2, entries5) => entries5.length > items2.length ? entries5 : items2;
  function harvestFiber(id) {
    const hosts2 = harvestHosts();
    if (!hosts2.length) return;
    let host2;
    let items2 = [];
    let entries5 = [];
    for (const node of hosts2) {
      const paneId = paneIdOf(node);
      if (paneId && !sameConversation(id, paneId)) continue;
      const nextItems = [];
      const nextEntries = [];
      try {
        collectFiberTurns(reactFiber(node), 0, nextItems, nextEntries);
      } catch (e3) {
        logger18.warn("Fiber walk failed", e3);
        continue;
      }
      const next = pickSource(nextItems, nextEntries);
      const fiberId2 = typeof next[0]?.conversationId === "string" ? next[0].conversationId : "";
      if (fiberId2 && !sameConversation(id, fiberId2)) continue;
      const current5 = pickSource(items2, entries5);
      if (next.length > current5.length) {
        host2 = node;
        items2 = nextItems;
        entries5 = nextEntries;
      }
    }
    if (!host2) return;
    const source = pickSource(items2, entries5);
    if (!source.length) return;
    const fiberId = typeof source[0]?.conversationId === "string" ? source[0].conversationId : "";
    const entry2 = conversationEntry2(id);
    entry2.title = sidebarTitle2(id) ?? sidebarTitle2(fiberId || id) ?? entry2.title;
    harvestTimes(entry2, host2);
    const key = conversationKey(id);
    if (!firstAt.has(key)) firstAt.set(key, Date.now());
    const labeled = source.filter((row3) => callText(row3.getLabel) || previewText(row3.getPreview)).length;
    const settled2 = harvestSettled2(id);
    if (!settled2 && labeled > (sourceLen.get(key) ?? 0)) grownAt.delete(key);
    const visibleIds = paneTurnIds(host2);
    const known2 = chainIds(entry2);
    const pending3 = pendingOf(key);
    const grace = Date.now() - (firstAt.get(key) ?? 0) < HARVEST_GRACE_MS;
    for (const row3 of source) {
      let turnId = "";
      if (typeof row3.turnId === "string") turnId = row3.turnId;
      else if (typeof row3.turnKey === "string") turnId = row3.turnKey.replace(/^.*turn:/, "");
      const userId = typeof row3.historyEntityKey === "string" ? row3.historyEntityKey : turnId ? `turn:${turnId}` : "";
      const item = itemFor(items2, row3);
      const userText2 = callText(item?.getLabel ?? row3.getLabel);
      const assistantText = previewText(item?.getPreview ?? row3.getPreview);
      if (turnId && !userText2 && !assistantText) pending3.add(turnId);
      const seen2 = [userId, turnId].some((value) => aliases(value).some((alias) => known2.has(alias) || visibleIds.has(alias)));
      if (settled2 && !seen2 && !(grace && turnId && pending3.has(turnId))) continue;
      const time2 = typeof row3.timestampSeparatorAtMs === "number" ? row3.timestampSeparatorAtMs : null;
      if (userId && userText2) {
        mergeMessage(entry2, messageOf(userId, "user", userText2, time2));
        if (time2) entry2.times.set(userId, time2);
      }
      if (turnId && assistantText) mergeMessage(entry2, messageOf(`${turnId}:assistant`, "assistant", assistantText, time2));
      if (turnId && (userText2 || assistantText)) pending3.delete(turnId);
    }
    noteFiber(entry2, labeled);
    publish(entry2);
  }
  function roleOfItem(item) {
    if (isChatRole2(item.role)) return item.role;
    const type = typeof item.type === "string" ? item.type : typeof item.itemType === "string" ? item.itemType : "";
    if (/user/i.test(type)) return "user";
    if (/agent|assistant/i.test(type)) return "assistant";
    return null;
  }
  function textOfItem(item) {
    if (typeof item.text === "string") return item.text;
    if (typeof item.content === "string") return item.content;
    if (isRecord(item.content) && typeof item.content.text === "string") return item.content.text;
    return "";
  }
  function ingestItem(threadId, item) {
    if (!threadId || !isRecord(item)) return;
    const id = typeof item.id === "string" ? item.id : typeof item.itemId === "string" ? item.itemId : "";
    const role = roleOfItem(item);
    const text = textOfItem(item);
    if (!id || !role) return;
    const entry2 = conversationEntry2(threadId);
    mergeMessage(entry2, messageOf(id, role, text));
    publish(entry2);
  }
  function onNote2(note) {
    const thread = note.params?.thread;
    const threadId = note.params?.threadId ?? (isRecord(thread) && typeof thread.id === "string" ? thread.id : void 0);
    if (note.params?.item) ingestItem(threadId, note.params.item);
    for (const item of note.params?.items ?? []) ingestItem(threadId, item);
    if (isRecord(thread) && Array.isArray(thread.items)) {
      for (const item of thread.items) ingestItem(threadId, item);
    }
  }
  protocol.on("note", onNote2);

  var impl5 = () => pickHost(network_exports, network_exports2);
  var parseConversation2 = bridgeValue(() => impl5().parseConversation, parseConversation);
  var installNetworkTap2 = bridgeValue(() => impl5().installNetworkTap, installNetworkTap);
  var network3 = bridgeValue(() => impl5().network, network);
  var conversationData3 = bridgeValue(() => impl5().conversationData, conversationData);
  var harvestSettled3 = bridgeValue(() => impl5().harvestSettled, harvestSettled);
  var activeGenerateCount3 = bridgeValue(() => impl5().activeGenerateCount, activeGenerateCount);

  var impl6 = () => pickHost(route_exports2, route_exports);
  var checkRoute3 = bridgeValue(() => impl6().checkRoute, checkRoute2);
  var onRouteChange3 = bridgeValue(() => impl6().onRouteChange, onRouteChange2);
  var conversationIdFromHref3 = bridgeValue(() => impl6().conversationIdFromHref, conversationIdFromHref2);
  var currentConversationId3 = bridgeValue(() => impl6().currentConversationId, currentConversationId2);
  var isHomePath3 = bridgeValue(() => impl6().isHomePath, isHomePath2);
  var isProjectHome3 = bridgeValue(() => impl6().isProjectHome, isProjectHome2);
  var isTemporaryChat3 = bridgeValue(() => impl6().isTemporaryChat, isTemporaryChat2);
  var sameConversationId3 = bridgeValue(() => impl6().sameConversationId, sameConversationId2);

  var impl7 = () => pickHost(selectors_exports2, selectors_exports);
  var Sel3 = bridgeValue(() => impl7().Sel, Sel2);

  var impl8 = () => pickHost(thread_exports, thread_exports2);
  var threadScroller3 = bridgeValue(() => impl8().threadScroller, threadScroller);
  var unitMessageIds3 = bridgeValue(() => impl8().unitMessageIds, unitMessageIds);
  var outerMessageUnits3 = bridgeValue(() => impl8().outerMessageUnits, outerMessageUnits);
  var listTurns3 = bridgeValue(() => impl8().listTurns, listTurns);
  var turnSummary3 = bridgeValue(() => impl8().turnSummary, turnSummary);
  var chainSummary3 = bridgeValue(() => impl8().chainSummary, chainSummary);
  var isRole3 = bridgeValue(() => impl8().isRole, isRole);
  var hasThreadShell3 = bridgeValue(() => impl8().hasThreadShell, hasThreadShell);
  var pageConversationKey3 = bridgeValue(() => impl8().pageConversationKey, pageConversationKey);
  var threadRoot3 = bridgeValue(() => impl8().threadRoot, threadRoot);
  var searchUnitRole3 = bridgeValue(() => impl8().searchUnitRole, searchUnitRole);
  var isReversedScroller3 = bridgeValue(() => impl8().isReversedScroller, isReversedScroller);

  var HOVER_CLOSE_MS = 80;
  var HOVER_TOWARD_MS = 420;
  function side(p3, a3, b3) {
    return (p3.x - b3.x) * (a3.y - b3.y) - (a3.x - b3.x) * (p3.y - b3.y);
  }
  function pointInTriangle(p3, a3, b3, c3) {
    const x4 = side(p3, a3, b3);
    const y3 = side(p3, b3, c3);
    const z4 = side(p3, c3, a3);
    return !((x4 < 0 || y3 < 0 || z4 < 0) && (x4 > 0 || y3 > 0 || z4 > 0));
  }
  function facingCorners(from, to) {
    const dx = (to.left + to.right) / 2 - (from.left + from.right) / 2;
    const dy = (to.top + to.bottom) / 2 - (from.top + from.bottom) / 2;
    if (Math.abs(dx) >= Math.abs(dy)) {
      const x4 = dx < 0 ? to.right : to.left;
      return [{ x: x4, y: to.top }, { x: x4, y: to.bottom }];
    }
    const y3 = dy < 0 ? to.bottom : to.top;
    return [{ x: to.left, y: y3 }, { x: to.right, y: y3 }];
  }
  function distToRect(p3, rect) {
    const x4 = clamp(p3.x, rect.left, rect.right);
    const y3 = clamp(p3.y, rect.top, rect.bottom);
    return Math.hypot(p3.x - x4, p3.y - y3);
  }
  function hoverIntent(opts) {
    const closeDelay = opts.closeDelay ?? HOVER_CLOSE_MS;
    const towardDelay = opts.towardDelay ?? HOVER_TOWARD_MS;
    let timer4 = 0;
    let held3 = false;
    let apex = null;
    let prev = null;
    const unlisten = () => {
      document.removeEventListener("pointermove", onMove, true);
    };
    const clear3 = () => {
      if (timer4) window.clearTimeout(timer4);
      timer4 = 0;
      unlisten();
      apex = null;
      prev = null;
    };
    const release5 = () => {
      clear3();
      if (!held3) return;
      held3 = false;
      opts.setHeld(false);
    };
    const hold = () => {
      if (held3) return;
      held3 = true;
      opts.setHeld(true);
    };
    const schedule2 = (ms) => {
      if (timer4) window.clearTimeout(timer4);
      timer4 = window.setTimeout(release5, ms);
    };
    const toward = (p3) => {
      const panel3 = opts.panel();
      const trigger = opts.trigger();
      if (!panel3 || !apex) return false;
      const box = panel3.getBoundingClientRect();
      if (box.width <= 0 && box.height <= 0) return false;
      const origin = trigger?.getBoundingClientRect();
      const [a3, b3] = origin && (origin.width || origin.height) ? facingCorners(origin, box) : [{ x: box.left, y: box.top }, { x: box.right, y: box.bottom }];
      if (pointInTriangle(p3, apex, a3, b3)) return true;
      return prev != null && distToRect(p3, box) < distToRect(prev, box) - 0.25;
    };
    const onMove = (event) => {
      const p3 = { x: event.clientX, y: event.clientY };
      if (opts.over(event.target)) {
        clear3();
        return;
      }
      if (toward(p3)) schedule2(towardDelay);
      else release5();
      prev = p3;
    };
    return {
      enter() {
        clear3();
      },
      leave(event) {
        if (opts.over(event.relatedTarget)) {
          clear3();
          return;
        }
        apex = { x: event.clientX, y: event.clientY };
        prev = apex;
        hold();
        document.addEventListener("pointermove", onMove, true);
        schedule2(closeDelay);
      },
      dispose() {
        clear3();
        held3 = false;
      }
    };
  }

  var styles_css_default = '/*\n * Bloom++, a modification for chatgpt.com\n * Copyright (c) 2026 Bloom contributors\n * SPDX-License-Identifier: GPL-3.0-or-later\n */\n\n.bloom-nav-root {\n    position: fixed;\n    z-index: var(--bloom-z-chrome);\n    display: flex;\n    align-items: center;\n    justify-content: flex-end;\n    pointer-events: none;\n    contain: layout style;\n}\n\n.bloom-nav-rail {\n    display: flex;\n    flex-direction: column;\n    align-items: flex-end;\n    max-height: 100%;\n    padding: 0.5rem 0;\n    overflow-y: auto;\n    scrollbar-width: none;\n}\n\n.bloom-nav-tick {\n    --bloom-nav-tick: color-mix(in srgb, var(--bloom-fg) 40%, transparent);\n\n    width: 1.25rem;\n    height: 0.5rem;\n    flex: none;\n    background: linear-gradient(var(--bloom-nav-tick), var(--bloom-nav-tick)) center / 100% 2px no-repeat;\n    pointer-events: auto;\n    transition: width 0.15s ease;\n}\n\n.bloom-nav-tick-assistant {\n    width: 0.875rem;\n}\n\n.bloom-nav-tick-current {\n    --bloom-nav-tick: color-mix(in srgb, var(--bloom-fg) 83%, transparent);\n\n    width: 1.75rem;\n    filter: drop-shadow(0 0 0.25rem color-mix(in srgb, var(--bloom-fg) 40%, transparent));\n}\n\n.bloom-nav-tick-streaming {\n    background: repeating-linear-gradient(90deg, color-mix(in srgb, var(--bloom-fg) 60%, transparent) 0 3px, transparent 3px 5px) center / 100% 2px no-repeat;\n}\n\n.bloom-nav-bridge {\n    position: absolute;\n    inset-block: 0;\n    right: 100%;\n    width: 0.5rem;\n}\n\n.bloom-nav-toc {\n    position: absolute;\n    top: 50%;\n    right: calc(100% + 0.25rem);\n    display: none;\n    flex-direction: column;\n    gap: 0.25rem;\n    width: min(18rem, 70vw);\n    max-height: 100%;\n    overflow: auto;\n    padding: 0.5rem;\n    border: 1px solid var(--bloom-border);\n    border-radius: 1rem;\n    background: var(--bloom-surface);\n    box-shadow: var(--bloom-shadow);\n    pointer-events: auto;\n    transform: translateY(-50%);\n}\n\n.bloom-nav-root:is(:hover, .bloom-nav-open) .bloom-nav-toc {\n    display: flex;\n}\n\n.bloom-nav-root:is(:hover, .bloom-nav-open) .bloom-nav-bridge {\n    pointer-events: auto;\n}\n\n.bloom-nav-toc-head {\n    padding: 0 0.5rem;\n    color: var(--bloom-fg-3);\n    font-size: 0.75rem;\n    font-variant-numeric: tabular-nums;\n}\n\n.bloom-nav-toc-list {\n    display: flex;\n    flex-direction: column;\n    overflow-y: auto;\n}\n\n.bloom-nav-row {\n    display: flex;\n    align-items: center;\n    gap: 0.5rem;\n    min-width: 0;\n    padding: 0.375rem 0.5rem;\n    border-radius: 0.5rem;\n    font-size: 0.8125rem;\n    text-align: start;\n}\n\n.bloom-nav-row:hover,\n.bloom-nav-row[aria-current="true"] {\n    background: var(--bloom-hover);\n}\n\n.bloom-nav-flash {\n    outline: 2px solid var(--bloom-accent);\n    outline-offset: 0.25rem;\n    border-radius: 0.75rem;\n}\n';

  var cl4 = classNameFactory("bloom-nav-");
  var SUMMARY_CHARS = 80;
  var HIGHLIGHT_MS = 1200;
  var NEAR_SCREENS = 2;
  var SEEK_MS = 3e4;
  var SEEK_POLL_MS = 200;
  var SEEK_PAGE = 0.9;
  var LINE_RATIO = 0.28;
  var HEAD_HYST = 24;
  var EDGE_PX2 = 8;
  var EDGE_TAIL = 80;
  var OVERLAY_MIN = 80;
  var PIN_CHROME = `${Sel3.rightPanel}, ${Sel3.summaryPanel}`;
  var EMOJI = { user: "❓", assistant: "🤖" };
  var USER_SCROLL = ["wheel", "touchmove", "pointerdown"];
  var settings = definePluginSettings({
    showAssistant: { type: "boolean" /* BOOLEAN */, description: "List ChatGPT's replies in the navigator too, not only your messages.", default: true },
    jumpEffect: {
      type: "select" /* SELECT */,
      description: "Effect on the message you jump to.",
      options: [{ label: "Border", value: "border" }, { label: "None", value: "none" }],
      default: "border"
    }
  });
  var root2 = null;
  var entries = [];
  var current3 = -1;
  var aim = -1;
  var home = null;
  var signature = "";
  var seeking = 0;
  var unsubscribers = [];
  var scrollTarget = null;
  var watchedForm = null;
  var watchedChrome = /* @__PURE__ */ new Set();
  var resizeObserver;
  var controller2;
  var hover;
  var heldChat = "";
  var held = [];
  var branch = null;
  var superseded = /* @__PURE__ */ new Set();
  var outlines = /* @__PURE__ */ new Map();
  var lockPrepend = false;
  var shown = (item) => settings.store.showAssistant || item.role === "user";
  var turnKeyOf = (turn) => turn.el.closest("[data-turn-key]")?.getAttribute("data-turn-key") || turn.messageIds[0] || turn.role;
  function entryFromTurn(turn) {
    return { role: turn.role, summary: turnSummary3(turn), ids: turn.messageIds, turn, streaming: turn.streaming };
  }
  function pushEntry(group, entry2) {
    const previous2 = group.entries.at(-1);
    if (previous2?.role === "assistant" && entry2.role === "assistant") {
      group.entries[group.entries.length - 1] = { ...entry2, ids: [.../* @__PURE__ */ new Set([...previous2.ids, ...entry2.ids])] };
      return;
    }
    group.entries.push(entry2);
  }
  function liveGroups() {
    const groups2 = [];
    for (const turn of listTurns3()) {
      const entry2 = entryFromTurn(turn);
      const key = turnKeyOf(turn);
      const last3 = groups2.at(-1);
      const keyless = !turn.el.closest("[data-turn-key]");
      if (last3 && (last3.key === key || keyless && entry2.role === "assistant")) pushEntry(last3, entry2);
      else groups2.push({ key, entries: [entry2] });
    }
    return groups2;
  }
  function chainGroups() {
    const groups2 = [];
    for (const message of conversationData3(pageConversationKey3() || currentConversationId3())?.chain ?? []) {
      const entry2 = { role: message.role, summary: chainSummary3(message), ids: [message.id], turn: null, streaming: false };
      const last3 = groups2.at(-1);
      if (message.role === "assistant" && last3) pushEntry(last3, entry2);
      else groups2.push({ key: message.id, entries: [entry2] });
    }
    return groups2;
  }
  var groupIds = (group) => group.entries.flatMap((entry2) => entry2.ids);
  function sharesId(left, right) {
    const ids = new Set(groupIds(left));
    return groupIds(right).some((id) => ids.has(id));
  }
  var userText = (group) => normalizeText(group.entries.find((entry2) => entry2.role === "user")?.summary ?? "");
  var textCount = (groups2, text) => groups2.filter((group) => userText(group) === text).length;
  var blank = (entry2) => ({ ...entry2, turn: null, streaming: false });
  function releaseStale(memory2, live2) {
    const claimed = new Set(live2.flatMap((group) => group.entries.map((entry2) => entry2.turn?.el)).filter((el) => el != null));
    return memory2.map((group) => ({
      key: group.key,
      entries: group.entries.map((entry2) => {
        const el = entry2.turn?.el;
        if (!el || !el.isConnected || claimed.has(el)) return blank(entry2);
        const host2 = el.closest("[data-turn-key]")?.getAttribute("data-turn-key");
        return host2 && host2 !== group.key ? blank(entry2) : entry2;
      })
    }));
  }
  function absorb(into, live2) {
    const entries5 = live2.entries.map((entry2, index) => {
      const previous2 = into.entries[index];
      if (!previous2) return entry2;
      const ids = [.../* @__PURE__ */ new Set([...entry2.ids, ...previous2.ids])];
      return { ...entry2, ids, summary: entry2.summary || previous2.summary };
    });
    for (const entry2 of into.entries.slice(entries5.length)) entries5.push(blank(entry2));
    return { key: into.key, entries: entries5 };
  }
  function nearerTop() {
    const scroller = threadScroller3();
    if (!scroller) return false;
    const min = scroller.clientHeight - scroller.scrollHeight;
    return scroller.scrollTop - min <= Math.abs(scroller.scrollTop);
  }
  function placeLive(memory2, live2) {
    const next = releaseStale(memory2, live2).filter((group) => live2.some((item) => item.key === group.key) || !live2.some((item) => sharesId(item, group)));
    if (!live2.length) return next;
    if (!next.length) return live2;
    const knownAt = live2.findIndex((group) => next.some((item) => item.key === group.key));
    if (knownAt < 0) return nearerTop() ? live2.concat(next) : next.concat(live2);
    const anchorKey = live2[knownAt]?.key;
    const anchor = next.findIndex((item) => item.key === anchorKey);
    const placed = next.slice(0, anchor).concat(live2.slice(0, knownAt), next.slice(anchor));
    let cursor = placed.findIndex((item) => item.key === anchorKey);
    for (let index = knownAt; index < live2.length; index++) {
      const group = live2[index];
      if (!group) continue;
      const at = placed.findIndex((item) => item.key === group.key);
      if (at >= 0) {
        const previous2 = placed[at];
        if (previous2) placed[at] = absorb(previous2, group);
        cursor = at;
      } else {
        const text = userText(group);
        const sent = text ? placed.findIndex((item, at2) => at2 > cursor && !isLive(item) && userText(item) === text) : -1;
        const [early] = sent >= 0 ? placed.splice(sent, 1) : [];
        placed.splice(cursor + 1, 0, early ? { ...absorb(early, group), key: group.key } : group);
        cursor++;
      }
    }
    return placed;
  }
  function alignment(memory2, chain) {
    let bestScore = 0;
    let bestIds = 0;
    let bestOffset = 0;
    for (let offset = 1 - memory2.length; offset < chain.length; offset++) {
      let score2 = 0;
      let idHits = 0;
      for (let index = 0; index < memory2.length; index++) {
        const other = chain[index + offset];
        const item = memory2[index];
        if (!other || !item) continue;
        if (sharesId(item, other)) {
          score2 += 3;
          idHits++;
        } else if (userText(item) && userText(item) === userText(other)) score2++;
      }
      const closer = nearerTop() ? offset < bestOffset : offset > bestOffset;
      if (score2 > bestScore || score2 === bestScore && idHits > bestIds || score2 === bestScore && idHits === bestIds && closer) {
        bestScore = score2;
        bestIds = idHits;
        bestOffset = offset;
      }
    }
    return { score: bestScore, offset: bestOffset };
  }
  function paintChain(memory2, chain) {
    const entries5 = memory2.entries.map((entry2, index) => {
      const other = chain.entries[index];
      if (!other) return entry2;
      return { ...entry2, ids: [.../* @__PURE__ */ new Set([...entry2.ids, ...other.ids])], summary: entry2.summary || other.summary };
    });
    for (const extra of chain.entries.slice(entries5.length)) entries5.push({ ...extra, turn: null });
    return { key: memory2.key, entries: entries5 };
  }
  function cloneHeld(groups2) {
    return groups2.map((group) => ({ key: group.key, entries: group.entries.map((entry2) => ({ ...entry2 })) }));
  }
  function weave(memory2, chain, grow = true) {
    if (!chain.length) return memory2;
    if (!memory2.length) return chain;
    const { score: score2, offset } = alignment(memory2, chain);
    const merged = cloneHeld(memory2);
    if (score2 > 0) {
      for (let index = 0; index < merged.length; index++) {
        const other = chain[index + offset];
        const item = merged[index];
        if (!other || !item) continue;
        const text = userText(item);
        const unique = !!text && text === userText(other) && textCount(memory2, text) === 1 && textCount(chain, text) === 1;
        if (sharesId(item, other) || unique) merged[index] = paintChain(item, other);
      }
    }
    const before = [];
    const after = [];
    for (let chainIndex = 0; chainIndex < chain.length; chainIndex++) {
      const group = chain[chainIndex];
      if (!group) continue;
      const text = userText(group);
      if (!text || textCount(merged, text) > 0 || merged.some((item) => sharesId(item, group))) continue;
      if (!grow) continue;
      if (score2 > 0 && chainIndex < offset) before.push(group);
      else after.push(group);
    }
    return before.concat(merged, after);
  }
  var isLive = (group) => group.entries.some((entry2) => entry2.turn?.el.isConnected);
  function staleFrom(groups2, parent, user) {
    const at = groups2.findIndex((group) => groupIds(group).includes(parent));
    if (at >= 0) return at + 1;
    const first = groups2.find(isLive);
    return user && first && groupIds(first).includes(user) ? 0 : groups2.length;
  }
  function prune(groups2) {
    if (branch) {
      const { parent, user } = branch;
      for (const group of groups2.slice(staleFrom(groups2, parent, user))) {
        const ids = groupIds(group);
        if (!isLive(group) && !(user && ids.includes(user))) for (const id of ids) superseded.add(id);
      }
    }
    return groups2.filter((group) => isLive(group) || !groupIds(group).some((id) => superseded.has(id)));
  }
  function forget() {
    held = [];
    branch = null;
    superseded.clear();
  }
  function outlineSize(groups2) {
    return groups2.reduce((n2, group) => n2 + group.entries.length, 0);
  }
  function remember(chat, groups2) {
    if (!chat || !groups2.length) return;
    const prev = outlines.get(chat);
    if (!prev || outlineSize(groups2) >= outlineSize(prev)) outlines.set(chat, cloneHeld(groups2));
  }
  function listed() {
    const chat = pageConversationKey3();
    if (chat !== heldChat) {
      if (heldChat && held.length) remember(heldChat, held);
      heldChat = chat;
      const saved = chat ? outlines.get(chat) : void 0;
      if (saved?.length) {
        held = cloneHeld(saved);
        branch = null;
        superseded.clear();
        lockPrepend = true;
      } else {
        forget();
        lockPrepend = false;
      }
    }
    const live2 = liveGroups();
    const chain = chainGroups();
    if (!live2.length && !chain.length && !hasThreadShell3()) {
      held = [];
      return [];
    }
    if (lockPrepend && chat && !harvestSettled3(chat)) lockPrepend = false;
    held = prune(weave(placeLive(held, live2), chain, !lockPrepend));
    if (chat && held.length) remember(chat, held);
    if (!lockPrepend && chat && held.length && harvestSettled3(chat)) lockPrepend = true;
    return held.flatMap((group) => group.entries).filter(shown).filter((entry2) => entry2.ids.length || entry2.summary || entry2.streaming);
  }
  function markOpenTurn(items2) {
    for (const item of items2) item.streaming = !!item.turn?.el.isConnected && !!item.turn.streaming;
    if (!generationState3().generating || items2.some((item) => item.streaming)) return;
    const tail = items2.at(-1);
    if (!tail) return;
    if (tail.role === "assistant" || !settings.store.showAssistant) tail.streaming = true;
    else items2.push({ role: "assistant", summary: "", ids: [], turn: null, streaming: true });
  }
  function collect() {
    const items2 = listed();
    markOpenTurn(items2);
    return items2;
  }
  function viewBand(scroller) {
    const box = scroller.getBoundingClientRect();
    const composerTop = composerForm3()?.getBoundingClientRect().top;
    const bottom = Math.min(box.bottom, composerTop && composerTop > box.top ? composerTop : box.bottom);
    return { top: box.top, bottom };
  }
  function headTop(el) {
    const bodySel = `${Sel3.userBody}, ${Sel3.markdown}, ${Sel3.assistantMarkdown}`;
    const own = el.matches(bodySel);
    const body = own ? el : el.querySelector(bodySel);
    return (body ?? el).getBoundingClientRect().top;
  }
  function mountedAt(index) {
    const el = entries[index]?.turn?.el;
    return el?.isConnected ? el : null;
  }
  function paneEdge(scroller) {
    if (!entries.length) return null;
    const room = scroller.scrollHeight - scroller.clientHeight;
    const reversed = isReversedScroller3(scroller);
    const lead = Math.min(scroller.scrollTop, 0);
    const fromBottom = reversed ? -lead : room - scroller.scrollTop;
    const fromTop = reversed ? room + lead : scroller.scrollTop;
    const atBottom = room <= EDGE_PX2 || fromBottom <= EDGE_PX2;
    const atTop = room > EDGE_PX2 && fromTop <= EDGE_PX2;
    const { top, bottom } = viewBand(scroller);
    const first = mountedAt(0);
    const firstHead = first ? headTop(first) : Number.NaN;
    const geoTop = !!first && firstHead >= top - EDGE_PX2 && firstHead <= top + 48;
    const last3 = mountedAt(entries.length - 1);
    const foot = last3?.getBoundingClientRect().bottom ?? Number.NaN;
    const geoBottom = !!last3 && foot <= bottom + EDGE_PX2 && foot >= bottom - EDGE_TAIL;
    if (atBottom || geoBottom) return "bottom";
    if (atTop || geoTop) return "top";
    return null;
  }
  function pickByLine(scroller) {
    const { top, bottom } = viewBand(scroller);
    const line = top + Math.max(bottom - top, 0) * LINE_RATIO;
    const tops = [];
    let passed = -1;
    entries.forEach((entry2, index) => {
      const el = entry2.turn?.el;
      if (!el?.isConnected) {
        tops.push(Number.NaN);
        return;
      }
      const head = headTop(el);
      tops.push(head);
      if (passed < 0) passed = index;
      if (head <= line) passed = index;
    });
    if (passed < 0) return Math.max(entries.findIndex((entry2) => entry2.turn), 0);
    const curTop = tops[current3];
    if (!Number.isFinite(curTop)) return passed;
    if (passed === current3) return current3;
    if (passed > current3) return passed;
    if (curTop <= line + HEAD_HYST) return current3;
    return passed;
  }
  function readingIndex(scroller) {
    const edge = paneEdge(scroller);
    if (edge === "bottom") return entries.length - 1;
    if (edge === "top") return 0;
    return pickByLine(scroller);
  }
  function highlight(el) {
    if (settings.store.jumpEffect !== "border") return;
    el.classList.add(cl4("flash"));
    setTimeout(() => el.classList.remove(cl4("flash")), HIGHLIGHT_MS);
  }
  function jump(index) {
    const entry2 = entries[index];
    const scroller = threadScroller3();
    if (!entry2 || !scroller) return;
    if (!entry2.turn && !entry2.ids.length) {
      aim = index;
      markCurrent();
      scroller.scrollTo({ top: isReversedScroller3(scroller) ? 0 : scroller.scrollHeight });
      return;
    }
    aim = index;
    home = index ? null : { chat: currentConversationId3(), first: entry2.ids[0], until: Date.now() + SEEK_MS };
    markCurrent();
    const el = entry2.turn?.el;
    if (el?.isConnected) {
      const distance = Math.abs(el.getBoundingClientRect().top - scroller.getBoundingClientRect().top);
      el.scrollIntoView({ block: "start", behavior: distance < scroller.clientHeight * NEAR_SCREENS ? "smooth" : "auto" });
      highlight(el);
      return;
    }
    const mounted = entries.findIndex((item) => item.turn);
    const direction = mounted >= 0 && index < mounted ? -1 : 1;
    const token = ++seeking;
    const deadline = Date.now() + SEEK_MS;
    const seek = () => {
      const pane = threadScroller3();
      if (token !== seeking || Date.now() > deadline || !pane) return;
      entries = collect();
      const found = entries.find((item) => item.ids.some((id) => entry2.ids.includes(id)))?.turn?.el;
      if (found) {
        found.scrollIntoView({ block: "start" });
        highlight(found);
        aim = entries.findIndex((item) => item.turn?.el === found);
        markCurrent();
        return;
      }
      const top = pane.scrollTop;
      pane.scrollBy({ top: direction * pane.clientHeight * SEEK_PAGE, behavior: "instant" });
      if (pane.scrollTop === top) setTimeout(seek, SEEK_POLL_MS);
      else requestAnimationFrame(seek);
    };
    seek();
  }
  function row(entry2, index) {
    return h4("button", {
      class: cl4("row"),
      attrs: { "type": "button", "data-index": String(index), "data-message-id": entry2.ids[0] ?? "" },
      on: { click: () => jump(index) }
    }, h4("span", { text: EMOJI[entry2.role] }), h4("span", { class: "bloom-truncate", text: truncate(entry2.summary || "…", SUMMARY_CHARS) }));
  }
  function overlayLeft(scrollerBox) {
    let left = Infinity;
    for (const el of document.querySelectorAll(PIN_CHROME)) {
      if (!isVisible(el)) continue;
      const box = el.getBoundingClientRect();
      if (box.width < OVERLAY_MIN || box.height < OVERLAY_MIN) continue;
      if (box.left < scrollerBox.left + OVERLAY_MIN) continue;
      if (box.left < left) left = box.left;
    }
    return Number.isFinite(left) ? left : null;
  }
  function pin(scroller) {
    if (!root2) return;
    const scrollBox = scroller.getBoundingClientRect();
    const composerTop = composerForm3()?.getBoundingClientRect().top;
    const bottom = Math.min(scrollBox.bottom, composerTop && composerTop > scrollBox.top ? composerTop : scrollBox.bottom);
    const height = bottom - scrollBox.top;
    const edge = Math.min(scrollBox.right, overlayLeft(scrollBox) ?? Infinity);
    root2.style.right = `${document.documentElement.clientWidth - edge}px`;
    root2.style.top = `${scrollBox.top}px`;
    root2.style.height = height > 1 ? `${height}px` : "";
  }
  function render3() {
    const scroller = threadScroller3();
    entries = collect();
    if (!entries.length || !scroller) {
      hover?.dispose();
      hover = void 0;
      root2?.remove();
      root2 = null;
      signature = "";
      return;
    }
    if (scrollTarget !== scroller) {
      controller2?.abort();
      controller2 = new AbortController();
      scroller.addEventListener("scroll", frameScheduler(markCurrent), { passive: true, signal: controller2.signal });
      for (const type of USER_SCROLL) scroller.addEventListener(type, release, { passive: true, signal: controller2.signal });
      scrollTarget = scroller;
      resizeObserver?.disconnect();
      resizeObserver = new ResizeObserver(() => {
        if (scroller.isConnected) pin(scroller);
      });
      resizeObserver.observe(scroller);
      watchedForm = null;
      watchedChrome = /* @__PURE__ */ new Set();
    }
    const form = composerForm3();
    if (form && form !== watchedForm && resizeObserver) {
      resizeObserver.observe(form);
      watchedForm = form;
    }
    if (resizeObserver) {
      for (const el of document.querySelectorAll(PIN_CHROME)) {
        if (watchedChrome.has(el)) continue;
        resizeObserver.observe(el);
        watchedChrome.add(el);
      }
    }
    claimRoot();
    pin(scroller);
    const next = JSON.stringify(entries.map((entry2) => [entry2.role, entry2.ids]));
    if (next !== signature) {
      signature = next;
      aim = -1;
      rebuild();
      if (home && Date.now() < home.until && home.chat === currentConversationId3() && entries[0]?.ids[0] !== home.first) jump(0);
    } else {
      patch();
    }
    markCurrent();
  }
  function markCurrent() {
    if (!root2 || !scrollTarget) return;
    current3 = aim >= 0 ? aim : readingIndex(scrollTarget);
    root2.querySelectorAll(`.${cl4("tick")}`).forEach((tick, index) => tick.classList.toggle(cl4("tick-current"), index === current3));
    root2.querySelectorAll(`.${cl4("row")}`).forEach((row3) => row3.setAttribute("aria-current", String(Number(row3.dataset.index) === current3)));
    const head = root2.querySelector(`.${cl4("toc-head")}`);
    if (head) head.textContent = `${current3 + 1} / ${entries.length}`;
  }
  function patch() {
    root2?.querySelectorAll(`.${cl4("tick")}`).forEach((tick, index) => {
      const entry2 = entries[index];
      const title = truncate(entry2.summary, SUMMARY_CHARS);
      if (tick.title !== title) tick.title = title;
      tick.classList.toggle(cl4("tick-streaming"), entry2.streaming);
    });
    root2?.querySelectorAll(`.${cl4("row")}`).forEach((row3) => {
      const label = row3.lastElementChild;
      const text = truncate(entries[Number(row3.dataset.index)].summary || "…", SUMMARY_CHARS);
      if (label && label.textContent !== text) label.textContent = text;
    });
  }
  function rebuild() {
    const rail = root2?.querySelector(`.${cl4("rail")}`);
    rail?.replaceChildren(...entries.map((entry2, index) => h4("button", {
      class: classes(cl4("tick"), cl4(`tick-${entry2.role}`), entry2.streaming && cl4("tick-streaming"), index === current3 && cl4("tick-current")),
      title: truncate(entry2.summary, SUMMARY_CHARS),
      attrs: { "type": "button", "aria-label": `Jump to message ${index + 1}`, "data-message-id": entry2.ids[0] ?? "" },
      on: { click: () => jump(index) }
    })));
    root2?.querySelector(`.${cl4("toc-list")}`)?.replaceChildren(...entries.map(row));
  }
  var update = frameScheduler(render3);
  function dropExtra(node) {
    if (node === root2) return;
    const stop = node.__bloomNavStop;
    if (stop && stop !== teardown) {
      try {
        stop();
      } catch {
      }
    }
    if (node.isConnected && node !== root2) node.remove();
  }
  function keepOne() {
    const nodes = [...document.querySelectorAll('[data-bloom="navigator"]')];
    if (root2 && !root2.isConnected) root2 = null;
    if (root2 && nodes.includes(root2)) {
      for (const node of nodes) dropExtra(node);
      return;
    }
    root2 = nodes[0] ?? null;
    for (const node of nodes.slice(1)) dropExtra(node);
  }
  function bindHover() {
    hover?.dispose();
    hover = hoverIntent({
      over: (node) => node instanceof Node && !!root2?.contains(node),
      trigger: () => root2?.querySelector(`.${cl4("rail")}`),
      panel: () => root2?.querySelector(`.${cl4("toc")}`),
      setHeld: (held3) => root2?.classList.toggle(cl4("open"), held3)
    });
  }
  function claimRoot() {
    keepOne();
    if (root2 && !root2.querySelector(`.${cl4("rail")}`)) {
      root2.remove();
      root2 = null;
      signature = "";
    }
    if (!root2) {
      root2 = h4(
        "div",
        {
          class: `bloom-root ${cl4("root")}`,
          attrs: { "data-bloom": "navigator" },
          on: {
            pointerenter: () => hover?.enter(),
            pointerleave: (event) => hover?.leave(event)
          }
        },
        h4("div", { class: cl4("rail") }),
        h4("div", { class: cl4("bridge"), attrs: { "aria-hidden": "true" } }),
        h4("div", { class: cl4("toc") }, h4("div", { class: cl4("toc-head") }), h4("div", { class: cl4("toc-list") }))
      );
      signature = "";
    }
    if (!hover) bindHover();
    if (!root2.isConnected) document.body.append(root2);
    if (!root2.querySelector(`.${cl4("tick")}`)) signature = "";
    root2.__bloomNavStop = teardown;
  }
  function release() {
    aim = -1;
    home = null;
    seeking++;
  }
  function teardown() {
    for (const unsubscribe of unsubscribers) unsubscribe();
    unsubscribers = [];
    controller2?.abort();
    resizeObserver?.disconnect();
    resizeObserver = void 0;
    scrollTarget = null;
    watchedForm = null;
    watchedChrome = /* @__PURE__ */ new Set();
    removeEventListener("keydown", onKeydown, true);
    removeEventListener("resize", update);
    hover?.dispose();
    hover = void 0;
    if (root2) delete root2.__bloomNavStop;
    root2?.remove();
    root2 = null;
    signature = "";
    forget();
    outlines.clear();
    heldChat = "";
    lockPrepend = false;
    for (const node of document.querySelectorAll('[data-bloom="navigator"]')) dropExtra(node);
  }
  var isEditable = (el) => !!el && (el.matches("input, textarea, select, [contenteditable=''], [contenteditable='true']") || !!el.closest("[contenteditable='true']"));
  function onKeydown(event) {
    if (!root2 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || isEditable(document.activeElement) || visible("[data-bloom='settings'], [role='dialog']")) return;
    const targets2 = { ArrowUp: current3 - 1, ArrowDown: current3 + 1, Home: 0, End: entries.length - 1 };
    const target2 = targets2[event.key];
    if (target2 == null) {
      release();
      return;
    }
    if (target2 < 0 || target2 >= entries.length) return;
    event.preventDefault();
    event.stopPropagation();
    jump(target2);
  }
  var betterNavigator_default = definePlugin({
    name: "BetterNavigator",
    description: "An outline beside the thread: one tick per message, hover for the list, click to jump.",
    authors: ["Bloom contributors"],
    tags: ["chat", "ui"],
    icon: "list",
    enabledByDefault: true,
    settings,
    styles: styles_css_default,
    start() {
      keepOne();
      unsubscribers = [
        watchBody((mutations) => hostMutations(mutations) && update()),
        onRouteChange3(update),
        network3.on("conversation", update),
        network3.on("generate-start", ({ parentId, userId }) => {
          if (!parentId) return;
          branch = { parent: parentId, user: userId };
          update();
        }),
        generation3.on("rise", update),
        generation3.on("fall", update)
      ];
      addEventListener("keydown", onKeydown, true);
      addEventListener("resize", update, { passive: true });
      update();
    },
    stop: teardown,
    onSettingsChange: update
  });

  var styles_css_default2 = "/*\n * Bloom++, a modification for chatgpt.com\n * Copyright (c) 2026 Bloom contributors\n * SPDX-License-Identifier: GPL-3.0-or-later\n */\n\n.bloom-quotes-hit {\n    background: color-mix(in srgb, var(--bloom-fg) 16%, transparent);\n    border-radius: 0.25rem;\n}\n\nbutton.bloom-quotes-back {\n    position: fixed;\n    z-index: var(--bloom-z-chrome);\n    padding: 0.15rem 0.45rem;\n    border: 0;\n    border-radius: 999px;\n    background: var(--bloom-card, var(--main-surface-primary, #fff));\n    color: var(--bloom-fg);\n    font: inherit;\n    font-size: 0.75rem;\n    box-shadow: 0 1px 4px color-mix(in srgb, var(--bloom-fg) 25%, transparent);\n    cursor: pointer;\n}\n\n.bloom-quotes-chip {\n    position: fixed;\n    z-index: var(--bloom-z-chrome);\n    display: flex;\n    gap: 0.5rem;\n    align-items: center;\n    max-width: 40rem;\n    padding: 0.35rem 0.45rem 0.35rem 0.7rem;\n    border: 1px solid color-mix(in srgb, var(--bloom-fg) 16%, transparent);\n    border-radius: 0.75rem;\n    background: var(--bloom-card, var(--main-surface-primary, #fff));\n    color: var(--bloom-fg-2);\n    box-shadow: 0 4px 16px color-mix(in srgb, #000 12%, transparent);\n    cursor: pointer;\n}\n\n.bloom-quotes-text {\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n}\n\nbutton.bloom-quotes-x {\n    flex: none;\n    width: 1.5rem;\n    height: 1.5rem;\n    padding: 0;\n    border: 0;\n    border-radius: 999px;\n    background: transparent;\n    color: var(--bloom-fg);\n    font: inherit;\n    cursor: pointer;\n}\n";

  var cl5 = classNameFactory("bloom-quotes-");
  var STORAGE_KEY2 = "BloomBetterQuotes";
  var MAX = 40;
  var MIN_CLIP = 8;
  var FLASH_MS = 1800;
  var DISMISS = /close|remove|dismiss|clear|delete|取消|关闭|删除|移除/i;
  var KEEP = /submit|send|attach|dictat|stop|voice|mic|model|file|发送|听写|停止/i;
  var settings2 = definePluginSettings({
    jumpToPassage: { type: "boolean" /* BOOLEAN */, description: "Click a quote to jump to the passage, and the badge to jump back.", default: true },
    persistAcrossChats: { type: "boolean" /* BOOLEAN */, description: "Keep the composer quote card when switching chats and coming back.", default: true }
  });
  var unwatch;
  var unroute;
  var abort;
  var painting = false;
  var flashTimer = 0;
  var passageEl = null;
  var originEl = null;
  var badge = null;
  function quoteKey() {
    if (isAppHost()) return currentConversationId3() ?? "draft";
    return location.pathname.match(/\/c\/(?!local-)([\w-]+)/)?.[1] ?? (new URLSearchParams(location.search).get("temporary-chat") === "true" ? "temporary" : "draft");
  }
  function load() {
    try {
      const raw2 = JSON.parse(sessionStorage.getItem(STORAGE_KEY2) ?? "[]");
      if (!Array.isArray(raw2)) return [];
      return raw2.filter((item) => !!item && typeof item === "object" && typeof item.id === "string" && typeof item.text === "string" && !!item.text);
    } catch {
      return [];
    }
  }
  function save2(items2) {
    try {
      sessionStorage.setItem(STORAGE_KEY2, JSON.stringify(items2.slice(-MAX)));
    } catch {
    }
  }
  function textFor(id) {
    return load().find((item) => item.id === id)?.text ?? "";
  }
  function remember2(id, text) {
    const next = load().filter((item) => item.id !== id);
    next.push({ id, text });
    save2(next);
  }
  function forget2(id = quoteKey()) {
    save2(load().filter((item) => item.id !== id));
    removeFallback();
  }
  function moveDraft(id) {
    const draft = textFor("draft");
    if (!draft || textFor(id)) return;
    const next = load().filter((item) => item.id !== "draft");
    next.push({ id, text: draft });
    save2(next);
  }
  function labelOf(el) {
    return `${el.getAttribute("aria-label") ?? ""} ${el.getAttribute("title") ?? ""}`;
  }
  function isDismiss(btn) {
    const label = labelOf(btn);
    if (KEEP.test(label) && !/quote|引用/.test(label)) return false;
    if (/quote|引用/.test(label) && DISMISS.test(label)) return true;
    return DISMISS.test(label) && !KEEP.test(label);
  }
  function rowText(row3) {
    const clone3 = row3.cloneNode(true);
    const buttons = [...clone3.querySelectorAll("button, [role='button']")];
    const labels = new Set(buttons.map((btn) => btn.getAttribute("aria-label")).filter(Boolean));
    for (const btn of buttons) btn.remove();
    for (const leaf of clone3.querySelectorAll("*")) if (!leaf.children.length && labels.has(normalizeText(leaf.textContent ?? ""))) leaf.remove();
    return normalizeText(clone3.textContent ?? "");
  }
  function chipRow(btn) {
    const form = composerForm3();
    let node = btn.parentElement;
    let depth = 0;
    while (node && node !== form && depth < 5) {
      depth++;
      if (node.matches(Sel3.composerInput) || node.querySelector(Sel3.composerInput)) return null;
      if (node.closest("aside, [role='status'], [role='alert']") || node.querySelector("h1, h2, h3, h4, h5, h6")) return null;
      const text = rowText(node);
      if (text.length >= 2 && text.length <= 240) return node;
      node = node.parentElement;
    }
    return null;
  }
  function hostChip() {
    const form = composerForm3();
    if (!form) return null;
    for (const btn of form.querySelectorAll("button, [role='button']")) {
      if (btn.closest("[data-bloom]") || !isDismiss(btn)) continue;
      const row3 = chipRow(btn);
      const text = row3 ? rowText(row3) : "";
      if (row3 && text.length >= 2) return { row: row3, text, dismiss: btn };
    }
    return null;
  }
  function userUnit(el) {
    const unit = el.closest(Sel3.searchUnit) ?? el.closest(Sel3.oldMessage);
    if (!unit) return null;
    const role = searchUnitRole3(unit) ?? unit.getAttribute("data-conversation-role") ?? unit.getAttribute("data-message-author-role");
    return role === "user" ? unit : null;
  }
  function clipOf(text) {
    return normalizeText(text).slice(0, 48);
  }
  function findPassage(needle, skip) {
    const clip = clipOf(needle);
    if (clip.length < MIN_CLIP) return null;
    let best = null;
    for (const unit of outerMessageUnits3()) {
      if (skip && (unit === skip || skip.contains(unit) || unit.contains(skip))) continue;
      const text = normalizeText(unit.textContent ?? "");
      if (!text.includes(clip)) continue;
      const score2 = clip.length / Math.max(text.length, 1);
      if (!best || score2 > best.score) best = { el: unit, score: score2 };
    }
    return best?.el ?? null;
  }
  function mark(unit, needle) {
    const clip = clipOf(needle);
    let target2 = unit;
    for (const node of unit.querySelectorAll("p, li, blockquote, pre, h1, h2, h3")) {
      if (node.closest("[data-bloom]")) continue;
      if (normalizeText(node.textContent ?? "").includes(clip)) {
        target2 = node;
        break;
      }
    }
    document.querySelector(`.${cl5("hit")}`)?.classList.remove(cl5("hit"));
    target2.classList.add(cl5("hit"));
    window.clearTimeout(flashTimer);
    flashTimer = window.setTimeout(() => target2.classList.remove(cl5("hit")), FLASH_MS);
  }
  function scrollToEl(el) {
    const scroller = el.closest(Sel3.timelineScroll) ?? document.scrollingElement;
    if (!(scroller instanceof HTMLElement) && scroller !== document.scrollingElement) return;
    const box = el.getBoundingClientRect();
    if (box.height < 1 || !scroller) return;
    const pane = scroller.getBoundingClientRect();
    const form = composerForm3()?.getBoundingClientRect();
    const bottom = form && form.top > pane.top ? form.top : pane.bottom;
    const delta = box.top + box.height / 2 - (pane.top + bottom) / 2;
    if (Math.abs(delta) < 8) return;
    scroller.scrollTo({ top: scroller.scrollTop + delta, behavior: "smooth" });
  }
  function placeBadge() {
    if (!badge || !passageEl?.isConnected) return;
    const box = passageEl.getBoundingClientRect();
    if (box.width < 1) return;
    badge.style.top = `${Math.max(8, box.top + 8)}px`;
    badge.style.left = `${Math.max(8, box.right - badge.offsetWidth - 8)}px`;
  }
  function showBadge(passage, origin, needle) {
    passageEl = passage;
    originEl = origin;
    badge ??= h4("button", {
      class: `bloom-root ${cl5("back")}`,
      attrs: { "type": "button", "data-bloom": "quote-back", "aria-label": "Back to quote" },
      text: "Back"
    });
    if (!badge.isConnected) document.body.append(badge);
    mark(passage, needle);
    placeBadge();
  }
  function removeBadge() {
    badge?.remove();
    badge = null;
    passageEl = null;
    originEl = null;
    document.querySelector(`.${cl5("hit")}`)?.classList.remove(cl5("hit"));
  }
  function fallback() {
    return document.querySelector('[data-bloom="quote-chip"]');
  }
  function removeFallback() {
    fallback()?.remove();
  }
  function placeFallback(el) {
    const form = composerForm3();
    const box = form?.getBoundingClientRect();
    if (!box || box.width < 8) return;
    el.style.width = `${Math.max(120, box.width - 24)}px`;
    el.style.left = `${box.left + 12}px`;
    el.style.top = `${Math.max(8, box.top - el.offsetHeight - 8)}px`;
  }
  function paintFallback(text) {
    let el = fallback();
    if (!el) {
      el = h4(
        "div",
        { class: `bloom-root ${cl5("chip")}`, attrs: { "data-bloom": "quote-chip" } },
        h4("span", { class: cl5("text") }),
        h4("button", { class: cl5("x"), attrs: { "type": "button", "aria-label": "Remove quote" }, text: "×" })
      );
      document.body.append(el);
    }
    const label = el.querySelector(`.${cl5("text")}`);
    const shown4 = normalizeText(text);
    if (label && label.textContent !== shown4) label.textContent = shown4;
    el.dataset.text = text;
    placeFallback(el);
  }
  function render4() {
    if (painting) return;
    painting = true;
    try {
      const key = quoteKey();
      const host2 = hostChip();
      if (settings2.store.persistAcrossChats && host2 && textFor(key) !== host2.text) remember2(key, host2.text);
      const saved = settings2.store.persistAcrossChats ? textFor(key) : "";
      if (!saved || host2 && normalizeText(host2.text) === normalizeText(saved)) removeFallback();
      else paintFallback(saved);
      placeBadge();
    } finally {
      painting = false;
    }
  }
  function quotedClick(target2) {
    const chip = target2.closest('[data-bloom="quote-chip"]');
    if (chip instanceof HTMLElement && !target2.closest(`.${cl5("x")}`)) {
      const text = chip.dataset.text ?? chip.querySelector(`.${cl5("text")}`)?.textContent ?? "";
      return text ? { text, skip: null, origin: chip } : null;
    }
    const quote = target2.closest("blockquote");
    if (quote instanceof HTMLElement && !target2.closest("a, button")) {
      const unit = userUnit(quote);
      const text = normalizeText(quote.textContent ?? "");
      if (unit && text) return { text, skip: unit, origin: quote };
    }
    const form = composerForm3();
    if (!form || !form.contains(target2) || isComposerInput3(target2) || target2.closest("button, [role='button']")) return null;
    const host2 = hostChip();
    if (!host2 || !host2.row.contains(target2)) return null;
    return { text: host2.text, skip: null, origin: host2.row };
  }
  function onPointerDown(event) {
    const { target: target2 } = event;
    if (!(target2 instanceof Element)) return;
    if (target2.closest('[data-bloom="quote-back"]')) {
      event.preventDefault();
      event.stopPropagation();
      if (originEl?.isConnected) scrollToEl(originEl);
      return;
    }
    if (target2.closest(`.${cl5("x")}`)) {
      event.preventDefault();
      event.stopPropagation();
      forget2();
      return;
    }
    const host2 = hostChip();
    if (host2 && (target2 === host2.dismiss || host2.dismiss.contains(target2))) {
      forget2();
      return;
    }
    if (isSend(target2)) consume();
    if (!settings2.store.jumpToPassage) return;
    const quote = quotedClick(target2);
    if (!quote) return;
    const passage = findPassage(quote.text, quote.skip);
    if (!passage) return;
    event.preventDefault();
    event.stopPropagation();
    showBadge(passage, quote.origin, quote.text);
    scrollToEl(passage);
  }
  function isSend(target2) {
    const btn = target2.closest("button, [role='button']");
    if (!(btn instanceof HTMLElement) || btn.closest("[data-bloom]")) return false;
    const form = composerForm3();
    if (!form?.contains(btn)) return false;
    return /send|submit|发送|提交/i.test(labelOf(btn)) && !DISMISS.test(labelOf(btn));
  }
  function isComposerEnter(event) {
    if (!(event instanceof KeyboardEvent) || event.key !== "Enter" || event.shiftKey || event.isComposing) return false;
    return isComposerInput3(event.target);
  }
  function consume() {
    if (!settings2.store.persistAcrossChats) return;
    const key = quoteKey();
    const saved = textFor(key);
    if (!saved) return;
    if (!hostChip()) {
      const draft = readDraft3();
      const clip = clipOf(saved);
      if (clip.length >= MIN_CLIP && !normalizeText(draft).includes(clip)) writeDraft3(`> ${saved}

${draft}`.trim());
    }
    forget2(key);
  }
  function onKeyDown(event) {
    if (isComposerEnter(event)) consume();
  }
  function onRoute3(change) {
    if (!change.prevId && change.id) moveDraft(change.id);
    render4();
  }
  var betterQuotes_default = definePlugin({
    name: "BetterQuotes",
    description: "Jump between a quote and its source, and keep the composer quote card when switching chats.",
    authors: ["Bloom contributors"],
    tags: ["chat", "ui"],
    icon: "quote",
    enabledByDefault: true,
    settings: settings2,
    styles: styles_css_default2,
    onSettingsChange(key) {
      if (key === "jumpToPassage" && !settings2.store.jumpToPassage) removeBadge();
      if (key === "persistAcrossChats" && !settings2.store.persistAcrossChats) {
        sessionStorage.removeItem(STORAGE_KEY2);
        removeFallback();
      }
      render4();
    },
    start() {
      abort = new AbortController();
      document.addEventListener("pointerdown", onPointerDown, { capture: true, signal: abort.signal });
      document.addEventListener("keydown", onKeyDown, { capture: true, signal: abort.signal });
      addEventListener("scroll", placeBadge, { capture: true, passive: true, signal: abort.signal });
      unroute = onRouteChange3(onRoute3);
      unwatch = watchBody((mutations) => hostMutations(mutations) && render4());
    },
    stop() {
      abort?.abort();
      abort = void 0;
      unroute?.();
      unroute = void 0;
      unwatch?.();
      unwatch = void 0;
      window.clearTimeout(flashTimer);
      removeBadge();
      removeFallback();
    }
  });

  var STYLE_OPTIONS = [
    { label: "Emoji", value: "original" },
    { label: "Badge", value: "badge" },
    { label: "Dot", value: "dot" },
    { label: "Tint", value: "hole" },
    { label: "Fill", value: "bg" }
  ];
  var COLORS2 = {
    rotate: "#3B82F6",
    done: "#22C55E",
    ready: "#F59E0B",
    error: "#EF4444"
  };
  var EMOJI2 = {
    rotate: "🔄",
    done: "✔️",
    ready: "👍",
    error: "🚫"
  };
  var OPENAI_PATH = "M21.55 10.004a5.416 5.416 0 00-.478-4.501c-1.217-2.09-3.662-3.166-6.05-2.66A5.59 5.59 0 0010.831 1C8.39.995 6.224 2.546 5.473 4.838A5.553 5.553 0 001.76 7.496a5.487 5.487 0 00.691 6.5 5.416 5.416 0 00.477 4.502c1.217 2.09 3.662 3.165 6.05 2.66A5.586 5.586 0 0013.168 23c2.443.006 4.61-1.546 5.361-3.84a5.553 5.553 0 003.715-2.66 5.488 5.488 0 00-.693-6.497v.001zm-8.381 11.558a4.199 4.199 0 01-2.675-.954c.034-.018.093-.05.132-.074l4.44-2.53a.71.71 0 00.364-.623v-6.176l1.877 1.069c.02.01.033.029.036.05v5.115c-.003 2.274-1.87 4.118-4.174 4.123zM4.192 17.78a4.059 4.059 0 01-.498-2.763c.032.02.09.055.131.078l4.44 2.53c.225.13.504.13.73 0l5.42-3.088v2.138a.068.068 0 01-.027.057L9.9 19.288c-1.999 1.136-4.552.46-5.707-1.51h-.001zM3.023 8.216A4.15 4.15 0 015.198 6.41l-.002.151v5.06a.711.711 0 00.364.624l5.42 3.087-1.876 1.07a.067.067 0 01-.063.005l-4.489-2.559c-1.995-1.14-2.679-3.658-1.53-5.63h.001zm15.417 3.54l-5.42-3.088L14.896 7.6a.067.067 0 01.063-.006l4.489 2.557c1.998 1.14 2.683 3.662 1.529 5.633a4.163 4.163 0 01-2.174 1.807V12.38a.71.71 0 00-.363-.623zm1.867-2.773a6.04 6.04 0 00-.132-.078l-4.44-2.53a.731.731 0 00-.729 0l-5.42 3.088V7.325a.068.068 0 01.027-.057L14.1 4.713c2-1.137 4.555-.46 5.707 1.513.487.833.664 1.809.499 2.757h.001zm-11.741 3.81l-1.877-1.068a.065.065 0 01-.036-.051V6.559c.001-2.277 1.873-4.122 4.181-4.12.976 0 1.92.338 2.671.954-.034.018-.092.05-.131.073l-4.44 2.53a.71.71 0 00-.365.623l-.003 6.173v.002zm1.02-2.168L12 9.25l2.414 1.375v2.75L12 14.75l-2.415-1.375v-2.75z";
  var SIZE = 32;
  var CANVAS_UNITS = 64;
  var MARK = "#FCFCFC";
  var INK = "#111111";
  var PLATE_RADIUS = 14;
  var BADGE_CENTER = 51.5;
  var BADGE_RING = 12.5;
  var BADGE_FILL = 9.75;
  var DOT_CENTER = 52;
  var DOT_RING = 10.5;
  var DOT_FILL = 7.75;
  var GLYPHS = {
    rotate: (ctx) => ctx.arc(BADGE_CENTER, BADGE_CENTER, 6, -Math.PI / 2, Math.PI * 0.7),
    done: (ctx) => {
      ctx.moveTo(46.5, 51.75);
      ctx.lineTo(50, 55.25);
      ctx.lineTo(56.75, 47.5);
    },
    ready: (ctx) => {
      ctx.moveTo(51.5, 56.5);
      ctx.lineTo(51.5, 46.5);
      ctx.moveTo(46.5, 51.25);
      ctx.lineTo(51.5, 46.25);
      ctx.lineTo(56.5, 51.25);
    },
    error: (ctx) => {
      ctx.moveTo(47.25, 47.25);
      ctx.lineTo(55.75, 55.75);
      ctx.moveTo(55.75, 47.25);
      ctx.lineTo(47.25, 55.75);
    }
  };
  function paint(draw2) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = SIZE;
    const ctx = canvas.getContext("2d");
    if (!ctx) return "";
    ctx.scale(SIZE / CANVAS_UNITS, SIZE / CANVAS_UNITS);
    draw2(ctx);
    return canvas.toDataURL("image/png");
  }
  function blossom(ctx, fill, halo) {
    ctx.save();
    ctx.translate(8, 8);
    ctx.scale(2, 2);
    const path = new Path2D(OPENAI_PATH);
    if (halo) {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.35;
      ctx.lineJoin = "round";
      ctx.stroke(path);
    }
    ctx.fillStyle = fill;
    ctx.fill(path, "evenodd");
    ctx.restore();
  }
  function disc(ctx, center, radius, fill) {
    ctx.beginPath();
    ctx.arc(center, center, radius, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  }
  function badge2(ctx, state3) {
    disc(ctx, BADGE_CENTER, BADGE_RING, INK);
    disc(ctx, BADGE_CENTER, BADGE_FILL, COLORS2[state3]);
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 2.2;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    GLYPHS[state3](ctx);
    ctx.stroke();
  }
  function plate(ctx, fill) {
    ctx.beginPath();
    ctx.roundRect(0, 0, CANVAS_UNITS, CANVAS_UNITS, PLATE_RADIUS);
    ctx.fillStyle = fill;
    ctx.fill();
  }
  var emoji = (glyph) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">${glyph}</text></svg>`)}`;
  function drawIcon(style, state3) {
    switch (style) {
      case "original":
        return emoji(EMOJI2[state3]);
      case "hole":
        return paint((ctx) => blossom(ctx, COLORS2[state3], true));
      case "bg":
        return paint((ctx) => {
          plate(ctx, COLORS2[state3]);
          blossom(ctx, MARK, false);
        });
      case "dot":
        return paint((ctx) => {
          blossom(ctx, MARK, true);
          disc(ctx, DOT_CENTER, DOT_RING, INK);
          disc(ctx, DOT_CENTER, DOT_FILL, COLORS2[state3]);
        });
      case "badge":
        return paint((ctx) => {
          blossom(ctx, MARK, true);
          badge2(ctx, state3);
        });
    }
  }

  var OVERLAY_ID = "bloom-chat-state-favicon";
  var PARKED_REL = "data-bloom-rel";
  var PARKED_MEDIA = "data-bloom-media";
  var PARKED = "bloom-parked-icon";
  var FALLBACK_ICON = "/favicon.ico";
  var settings3 = definePluginSettings({
    style: { type: "select" /* SELECT */, description: "How the tab icon shows the chat state.", options: STYLE_OPTIONS, default: "bg" }
  });
  var outcome2 = null;
  var draftAtOutcome = "";
  var shown2 = null;
  var officialHref = "";
  var cache = /* @__PURE__ */ new Map();
  var headObserver;
  var unsubscribers2 = [];
  var iconLinks = () => [...document.head.querySelectorAll(`link[rel~="icon"], link[${PARKED_REL}]`)];
  function park() {
    for (const link of iconLinks()) {
      if (link.id === OVERLAY_ID) continue;
      if (!link.hasAttribute(PARKED_REL)) {
        officialHref ||= link.href;
        link.setAttribute(PARKED_REL, link.rel);
        link.setAttribute(PARKED_MEDIA, link.getAttribute("media") ?? "");
      }
      if (link.rel !== PARKED) link.rel = PARKED;
      if (link.media !== "not all") link.media = "not all";
    }
  }
  function unpark() {
    for (const link of iconLinks()) {
      const rel = link.getAttribute(PARKED_REL);
      if (rel == null) continue;
      link.rel = rel;
      const media = link.getAttribute(PARKED_MEDIA);
      if (media) link.media = media;
      else link.removeAttribute("media");
      link.removeAttribute(PARKED_REL);
      link.removeAttribute(PARKED_MEDIA);
    }
  }
  function overlay() {
    let link = document.getElementById(OVERLAY_ID);
    if (!link) {
      link = document.createElement("link");
      link.id = OVERLAY_ID;
      link.rel = "icon";
    }
    if (document.head.lastElementChild !== link) document.head.append(link);
    return link;
  }
  function iconFor(state3) {
    if (state3 === "wait") return officialHref || FALLBACK_ICON;
    const style = settings3.store.style;
    const key = `${style}:${state3}`;
    let url = cache.get(key);
    if (!url) cache.set(key, url = drawIcon(style, state3));
    return url;
  }
  function currentState(generating3) {
    if (generating3) return "rotate";
    const draft = readDraft3();
    if (outcome2 && draft && draft !== draftAtOutcome) outcome2 = null;
    if (outcome2 === "error") return "error";
    if (outcome2 === "done") return "done";
    return draft ? "ready" : "wait";
  }
  function render5(state3, force = false) {
    if (state3 === shown2 && !force) return;
    shown2 = state3;
    const link = overlay();
    const href = iconFor(state3);
    link.type = href.startsWith("data:image/png") ? "image/png" : "";
    if (link.href !== href) link.href = href;
  }
  function watchHead() {
    headObserver = new MutationObserver(() => {
      park();
      if (document.head.lastElementChild?.id !== OVERLAY_ID) overlay();
    });
    headObserver.observe(document.head, { childList: true });
  }
  var chatStateFavicons_default = definePlugin({
    name: "ChatStateFavicons",
    description: "Show the chat state in the tab icon: generating, done, draft ready or error.",
    authors: ["Bloom contributors"],
    tags: ["chat", "ui"],
    icon: "favicon",
    enabledByDefault: true,
    startAt: "HostReady" /* HostReady */,
    settings: settings3,
    start() {
      park();
      render5(currentState(generationState3().generating), true);
      watchHead();
      unsubscribers2 = [
        generation3.on("rise", () => {
          outcome2 = null;
          render5("rotate");
        }),
        generation3.on("fall", ({ outcome: result }) => {
          outcome2 = result === "done" || result === "error" ? result : null;
          draftAtOutcome = readDraft3();
          render5(currentState(false));
        }),
        generation3.on("context", ({ migrated }) => {
          if (!migrated) outcome2 = null;
        }),
        generation3.on("tick", ({ generating: generating3 }) => {
          park();
          render5(currentState(generating3));
        })
      ];
    },
    stop() {
      for (const unsubscribe of unsubscribers2) unsubscribe();
      unsubscribers2 = [];
      headObserver?.disconnect();
      document.getElementById(OVERLAY_ID)?.remove();
      unpark();
      shown2 = null;
      outcome2 = null;
    },
    onSettingsChange() {
      render5(shown2 ?? "wait", true);
    }
  });

  var INVITE_MARK = "data-bloom-invite";
  var INVITE_LABEL = /^(?:invite team members|invite members|邀请团队成员|邀请成员)$/i;
  var INVITE_SCOPE = ':is(button, a:not([href^="/c/"])):not(main *, [role="dialog"] *)';
  var GROUPS = {
    hideDownloadApps: [
      'a:is([href^="/download"], [href^="https://chatgpt.com/download"], [href^="https://openai.com/chatgpt/download"])',
      ':is(a, button):is([data-testid*="download-app" i], [data-testid="get-app-button"], [data-testid="mobile-app-cta"], [data-testid="sidebar-download-app"])',
      ':is(a, button):is([aria-label^="Download apps" i], [aria-label^="Download the ChatGPT app" i], [aria-label^="Download ChatGPT" i], [aria-label^="Get the app" i], [aria-label^="Get the ChatGPT app" i], [aria-label^="下载"])'
    ],
    hideDisclaimer: [
      '[data-testid*="disclaimer" i]',
      '[class*="vt-disclaimer"]',
      `${Sel3.timelineScroll} [class~="sticky"] [data-markdown-copy][class~="select-none"]`
    ],
    hideUpgrade: [
      '[data-testid*="upgrade" i]:not([data-testid*="model" i])',
      ':is([data-testid*="upsell" i], [data-testid^="get-plus"], [data-testid^="get-pro"], [data-testid^="get-go"], [data-testid^="get-business"], [data-testid^="get-team"])',
      'a:is([href*="/upgrade"], [href*="/pricing"], [href*="/checkout"], [href*="pay.openai.com"])',
      ':is(a, button):is([aria-label^="Upgrade" i], [aria-label^="Get Plus" i], [aria-label^="Get Pro" i], [aria-label^="Get Go" i], [aria-label^="Try Plus" i], [aria-label^="Try ChatGPT Go" i], [aria-label^="Try Go" i], [aria-label^="升级"])'
    ],
    hideLockedModels: [
      '[data-testid="model-lock-icon"]',
      ':is([data-testid="locked-model"], [data-testid="model-unavailable"], [data-testid="upsell-model"])',
      '[role="menu"] [role="menuitem"]:is([aria-disabled="true"], [data-disabled]):has([data-testid*="model" i], [data-testid="model-lock-icon"])',
      '[data-testid^="model-switcher-"]:is([aria-disabled="true"], [data-disabled="true"], [data-state="locked"])'
    ],
    hideHomePromo: [
      ':is([data-testid*="promo" i], [data-testid*="marketing-banner" i], [data-testid="welcome-banner"], [data-testid*="app-banner" i], [data-testid="try-codex"])'
    ],
    hideNotices: [
      'aside:has(button[aria-label="Dismiss migration notice"])',
      'div:is(:has(> aside:only-child), :has(> div:only-child > aside:only-child)):has(button[aria-label="Dismiss migration notice"])',
      'main aside[role="status"][aria-live="polite"][class~="select-none"]:has([class~="text-warning"]):has(button[class~="bg-primary-solid"])',
      'main div[class~="shrink-0"]:has(> aside[role="status"][aria-live="polite"][class~="select-none"]:only-child):has([class~="text-warning"]):has(button[class~="bg-primary-solid"])'
    ],
    hideAds: [
      ':is([data-testid="ad"], [data-testid^="ad-"], [data-testid*="ad-slot"], [data-testid*="sponsored" i], [data-ad-slot])',
      ':is([aria-label="Sponsored" i], [aria-label="Advertisement" i], [aria-label="赞助"], [aria-label="广告"])',
      'iframe:is([src*="doubleclick"], [src*="/ads/"])'
    ],
    hideInvite: [`[${INVITE_MARK}]`, `div:has(> [${INVITE_MARK}]:only-child)`]
  };
  var settings4 = definePluginSettings({
    hideDownloadApps: { type: "boolean" /* BOOLEAN */, description: "Hide Download apps and Get the app.", default: true },
    hideDisclaimer: { type: "boolean" /* BOOLEAN */, description: "Hide the “ChatGPT can make mistakes” notice.", default: true },
    hideUpgrade: { type: "boolean" /* BOOLEAN */, description: "Hide Upgrade, Get Plus, Get Pro and Try Go prompts.", default: true },
    hideLockedModels: { type: "boolean" /* BOOLEAN */, description: "Hide locked models in the model picker.", default: true },
    hideHomePromo: { type: "boolean" /* BOOLEAN */, description: "Hide promo banners on the home page.", default: true },
    hideAds: { type: "boolean" /* BOOLEAN */, description: "Hide ads and sponsored slots.", default: true },
    hideNotices: { type: "boolean" /* BOOLEAN */, description: "Hide the “Migrate your GPTs to plugins” notice and the Team “Turn on auto-reload” banner.", default: true },
    hideInvite: { type: "boolean" /* BOOLEAN */, description: "Hide Invite team members in the sidebar.", default: true }
  });
  var unwatch2;
  var active = false;
  function markInvite(mutations) {
    if (!hostMutations(mutations)) return;
    for (const el of document.querySelectorAll(`${INVITE_SCOPE}, [${INVITE_MARK}]`)) {
      if (!el.matches(INVITE_SCOPE) || !INVITE_LABEL.test(normalizeText(el.textContent ?? ""))) el.removeAttribute(INVITE_MARK);
      else if (!el.hasAttribute(INVITE_MARK)) el.setAttribute(INVITE_MARK, "");
    }
  }
  var cleaner_default = definePlugin({
    name: "Cleaner",
    description: "Hide Download apps, the mistakes notice, upgrade prompts, locked models, home promos, ads, notices and Invite team members.",
    authors: ["Bloom contributors"],
    tags: ["ui"],
    icon: "broom",
    enabledByDefault: true,
    startAt: "Init" /* Init */,
    settings: settings4,
    styles: () => hideRule(Object.entries(GROUPS).flatMap(([key, selectors]) => settings4.store[key] ? selectors : [])),
    start() {
      active = true;
      void whenBody2().then(() => {
        if (active && !unwatch2) unwatch2 = watchBody(markInvite);
      });
    },
    stop() {
      active = false;
      unwatch2?.();
      unwatch2 = void 0;
      for (const el of document.querySelectorAll(`[${INVITE_MARK}]`)) el.removeAttribute(INVITE_MARK);
    }
  });

  var conversation_exports = {};
  __export(conversation_exports, {
    conversationTitle: () => conversationTitle
  });
  var GENERIC_TITLES = /* @__PURE__ */ new Set(["chatgpt", "new chat", "新聊天", "codex"]);
  function pageTitle() {
    const title = normalizeText(document.title.replace(/\s*[|–-]\s*(?:ChatGPT|Codex)$/i, ""));
    return title && !GENERIC_TITLES.has(title.toLowerCase()) ? title : null;
  }
  function conversationTitle(id) {
    if (!id) return null;
    return sidebarTitle2(id) ?? (sameConversationId(id, currentConversationId()) ? pageTitle() : null);
  }

  var conversation_exports2 = {};
  __export(conversation_exports2, {
    conversationTitle: () => conversationTitle2
  });
  var GENERIC_TITLES2 = /* @__PURE__ */ new Set(["chatgpt", "new chat", "新聊天"]);
  function pageTitle2() {
    const title = normalizeText(document.title.replace(/\s*[|–-]\s*ChatGPT$/i, ""));
    return title && !GENERIC_TITLES2.has(title.toLowerCase()) ? title : null;
  }
  function conversationTitle2(id) {
    if (!id) return null;
    return conversationData(id)?.title ?? sidebarTitle(id) ?? (id === currentConversationId2() ? pageTitle2() : null);
  }

  var impl9 = () => pickHost(conversation_exports2, conversation_exports);
  var conversationTitle3 = bridgeValue(() => impl9().conversationTitle, conversationTitle2);

  var impl10 = () => pickHost(sidebar_exports, sidebar_exports2);
  var expandedFooters2 = bridgeValue(() => impl10().expandedFooters, expandedFooters);
  var sidebarMounts3 = bridgeValue(() => impl10().sidebarMounts, sidebarMounts);
  var textLeaves2 = bridgeValue(() => impl10().textLeaves, textLeaves);
  var markIdentity2 = bridgeValue(() => impl10().markIdentity, markIdentity);
  var accountMenu3 = bridgeValue(() => impl10().accountMenu, accountMenu);
  var sidebarTitle3 = bridgeValue(() => impl10().sidebarTitle, sidebarTitle);
  var projectName3 = bridgeValue(() => impl10().projectName, projectName);
  var profileChips3 = bridgeValue(() => impl10().profileChips, profileChips);
  var conversationLinks3 = bridgeValue(() => impl10().conversationLinks, conversationLinks);
  var openConversation3 = bridgeValue(() => impl10().openConversation, openConversation);
  var openHome3 = bridgeValue(() => impl10().openHome, openHome);

  var KEY = "complete-toast";
  var MS_PER_SECOND = 1e3;
  var settings5 = definePluginSettings({
    keepUntilDismissed: { type: "boolean" /* BOOLEAN */, description: "Don't auto-close the toast. Dismiss with ×, or by opening the chat.", default: false },
    duration: { type: "slider" /* SLIDER */, description: "Seconds before the toast closes. Ignored when Keep Until Dismissed is on.", min: 0, max: 20, default: 6, unit: "s" }
  });
  var shownId = null;
  var unsubscribers3 = [];
  function open(id) {
    openConversation3(id);
  }
  function show2(id) {
    shownId = id;
    showNotice({
      key: KEY,
      title: conversationTitle3(id) ?? "ChatGPT",
      message: "Response ready",
      type: "success",
      onClick: () => open(id),
      onClose: () => {
        shownId = null;
      },
      duration: settings5.store.keepUntilDismissed ? 0 : settings5.store.duration * MS_PER_SECOND
    });
  }
  var completeToast_default = definePlugin({
    name: "CompleteToast",
    description: "Show a toast when a chat you left finishes answering. Click it to open that chat.",
    authors: ["Bloom contributors"],
    tags: ["chat"],
    icon: "check",
    enabledByDefault: true,
    settings: settings5,
    start() {
      unsubscribers3 = [
        generation3.on("background", ({ conversationId }) => show2(conversationId)),
        onRouteChange3(({ id }) => id === shownId && closeNotice(KEY))
      ];
    },
    stop() {
      for (const unsubscribe of unsubscribers3) unsubscribe();
      unsubscribers3 = [];
      closeNotice(KEY);
    }
  });

  var FORM = `form:has(:is(${Sel3.composerInput})), ${Sel3.oldComposerForm}`;
  var LAYOUT_BODY = '[class*="ComposerLayoutBody"]';
  var LAYOUT_ROOT = '[class*="ComposerLayoutRoot"]';
  var LEGACY_PILL = '[class*="corner-superellipse"], [class*="bg-token-bg-primary"], [class*="bg-token-main-surface"], [class*="shadow-short"]';
  var PILL = `:is(${FORM}) ${LAYOUT_BODY}, :is(${FORM}):not(:has(${LAYOUT_BODY})) ${LAYOUT_ROOT}, :is(${FORM}):not(:has(${LAYOUT_BODY})):not(:has(${LAYOUT_ROOT})) :is(${LEGACY_PILL})`;
  var SLAB = '#thread-bottom-container, #thread-bottom, :has(> form textarea[name="prompt"])';
  var FADE = "#thread-bottom-container::after, #thread-bottom::after, .content-fade";
  var FILL = "var(--composer-layout-surface-background, var(--color-bg-primary, var(--bg-primary, var(--main-surface-primary, Canvas))))";
  var APP_FILL = "var(--color-background-composer-surface, var(--composer-background-color, var(--color-bg-primary, Canvas)))";
  var MARK2 = "composer-fill";
  var settings6 = definePluginSettings({
    opacity: { type: "slider" /* SLIDER */, description: "Composer background opacity. 100 keeps ChatGPT's own fill.", min: 0, max: 100, default: 100, unit: "%" },
    blur: { type: "slider" /* SLIDER */, description: "Backdrop blur, used when opacity is below 100.", min: 0, max: 40, default: 16, unit: "px" }
  });
  function css() {
    const { opacity, blur } = settings6.store;
    if (opacity >= 100) return "";
    if (isAppHost()) {
      const wash = `color-mix(in srgb, ${APP_FILL} ${opacity}%, transparent)`;
      return `[class*="ComposerLayoutRoot"], [data-composer-layout], [data-chatgpt-composer], [data-codex-composer-root]{--composer-layout-surface-background:${wash}!important;--composer-background-color:${wash}!important;--composer-layout-surface-backdrop-filter:blur(${blur}px)!important}`;
    }
    const clear3 = "background-color:transparent!important;background-image:none!important;box-shadow:none!important";
    const paint2 = `background-color:color-mix(in srgb, ${FILL} ${opacity}%, transparent)!important;background-image:none!important;backdrop-filter:blur(${blur}px)!important;-webkit-backdrop-filter:blur(${blur}px)!important`;
    const bareRoot = "background-color:transparent!important;background-image:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;overflow:clip!important";
    return `:is(${SLAB}), :is(${FORM}){${clear3}}${FADE}{display:none!important}${PILL}{${paint2}}:is(${FORM}):has(${LAYOUT_BODY}) ${LAYOUT_ROOT}{${bareRoot}}:is(${FORM}) :is(${Sel3.composerInput}){background-color:transparent!important}`;
  }
  function dropFills() {
    for (const node of document.querySelectorAll(`[data-bloom="${MARK2}"]`)) node.remove();
  }
  var composerOpacity_default = definePlugin({
    name: "ComposerOpacity",
    description: "Make the composer see-through with a blur, so the thread shows behind it.",
    authors: ["Bloom contributors"],
    tags: ["ui", "chat"],
    icon: "layout",
    enabledByDefault: true,
    startAt: "Init" /* Init */,
    settings: settings6,
    styles: css,
    start() {
      dropFills();
    },
    stop() {
      dropFills();
    },
    onSettingsChange() {
      dropFills();
    }
  });

  var STABLE_MS = 1200;
  var STALL_MS = 8e3;
  var SEND_RETRY_MS = 150;
  var SEND_ATTEMPTS = 20;
  var MAX_BURST = 6;
  var DEFAULT_PROMPT = "continue where you left";
  var TERMINAL = /message delivery timed out|please try again/i;
  var WAITING = /waiting for the complete answer/i;
  var settings7 = definePluginSettings({
    prompt: { type: "string" /* STRING */, description: "Sent when a reply stops on a delivery error.", default: DEFAULT_PROMPT, placeholder: DEFAULT_PROMPT }
  });
  var unsubscribers4 = [];
  var session = 0;
  var held2 = false;
  var burst = 0;
  var handled = "";
  var seen = "";
  var seenAt = 0;
  var sending = false;
  var releasing = false;
  var stallArmed = true;
  var stallKey = "";
  var stallAt = 0;
  var ownSend = false;
  var promptText = () => settings7.store.prompt.trim() || DEFAULT_PROMPT;
  function recoveryText() {
    return (visible(Sel3.recovery)?.textContent ?? "").replaceAll(/\s+/g, " ").trim();
  }
  function terminalNotice() {
    const text = recoveryText();
    if (!text || WAITING.test(text) || !TERMINAL.test(text)) return "";
    return text;
  }
  function waitingNotice() {
    const text = recoveryText();
    return text && WAITING.test(text) ? text : "";
  }
  function replySize() {
    const turns = threadRoot3()?.querySelectorAll(Sel3.turn);
    const last3 = turns?.[turns.length - 1];
    return `${last3?.getAttribute("data-turn-key") ?? ""}:${last3?.textContent?.length ?? 0}`;
  }
  function submit(text, attempt, ticket) {
    if (ticket !== session) return;
    if (generationState3().generating || readDraft3() !== text || attempt >= SEND_ATTEMPTS) {
      sending = false;
      if (!generationState3().generating) handled = "";
      return;
    }
    submitComposer3();
    setTimeout(() => submit(text, attempt + 1, ticket), SEND_RETRY_MS);
  }
  function send(text) {
    const ticket = session;
    if (generationState3().generating || readDraft3() && readDraft3() !== text) {
      sending = false;
      handled = "";
      return;
    }
    writeDraft3(text);
    ownSend = true;
    nextFrame(() => {
      if (ticket === session) submit(text, 0, ticket);
    });
  }
  function sendContinue(key) {
    if (key === handled || burst >= MAX_BURST || generationState3().generating || readDraft3()) return false;
    handled = key;
    burst += 1;
    sending = true;
    send(promptText());
    return true;
  }
  function consider() {
    if (held2 || sending || releasing) return;
    const now2 = Date.now();
    const notice2 = terminalNotice();
    if (notice2) {
      stallKey = "";
      if (notice2 !== seen) {
        seen = notice2;
        seenAt = now2;
        return;
      }
      if (now2 - seenAt < STABLE_MS) return;
      sendContinue(`${currentConversationId3() ?? ""}:${notice2}`);
      return;
    }
    seen = "";
    const waiting2 = waitingNotice();
    if (!waiting2) {
      stallArmed = true;
      stallKey = "";
      return;
    }
    if (!stallArmed || !generationState3().generating || readDraft3()) return;
    const finger = `${currentConversationId3() ?? ""}:${replySize()}`;
    if (finger !== stallKey) {
      stallKey = finger;
      stallAt = now2;
      return;
    }
    if (now2 - stallAt < STALL_MS || burst >= MAX_BURST) return;
    const button2 = stopButton3();
    if (!button2) return;
    releasing = true;
    button2.click();
  }
  function resetConversation() {
    session += 1;
    held2 = false;
    burst = 0;
    handled = "";
    seen = "";
    seenAt = 0;
    sending = false;
    releasing = false;
    stallArmed = true;
    stallKey = "";
    stallAt = 0;
    ownSend = false;
  }
  var continue_default = definePlugin({
    name: "Continue",
    description: "Send a continue prompt when a reply stops on a delivery error.",
    authors: ["Bloom contributors"],
    tags: ["chat"],
    icon: "play",
    enabledByDefault: true,
    settings: settings7,
    start() {
      resetConversation();
      unsubscribers4 = [
        generation3.on("rise", () => {
          held2 = false;
          handled = "";
          sending = false;
          if (!ownSend) return;
          ownSend = false;
          stallArmed = false;
          stallKey = "";
        }),
        generation3.on("fall", ({ outcome: outcome3 }) => {
          if (releasing) {
            releasing = false;
            if (outcome3 === "left") held2 = true;
            else sendContinue(`${currentConversationId3() ?? ""}:stall`);
            return;
          }
          if (outcome3 === "stopped" || outcome3 === "left") held2 = true;
          if (outcome3 === "done" && !terminalNotice()) burst = 0;
        }),
        generation3.on("context", ({ migrated }) => {
          if (!migrated) resetConversation();
        }),
        generation3.on("tick", consider)
      ];
    },
    stop() {
      for (const unsubscribe of unsubscribers4) unsubscribe();
      unsubscribers4 = [];
      resetConversation();
    }
  });

  var identity_exports = {};
  __export(identity_exports, {
    markSettingsAccount: () => markSettingsAccount,
    useIdentityMarks: () => useIdentityMarks
  });
  var EMAIL2 = /\S+@\S+\.\S+/;
  var SETTINGS_TITLE = /^(?:settings|设置|設定)$/i;
  var ACCOUNT_TITLE = /^(?:account|profile|账户|帳戶|账号|帳號|个人资料|個人資料)$/i;
  var LABELS = {
    name: /^(?:name|姓名|名称|顯示名稱|显示名称)$/i,
    username: /^(?:username|user name|用户名|用戶名|使用者名稱)$/i,
    email: /^(?:email|e-mail|邮箱|電子郵件|电子邮箱)$/i,
    plan: /^(?:plan|套餐|方案|订阅|訂閱)$/i,
    age: /^(?:age|birth year|date of birth|年龄|年齡|出生年份|出生日期|age verification|年龄验证|年齡驗證)$/i
  };
  var FIELD_IDS = {
    name: [Sel.settingsAccountName],
    username: [Sel.settingsAccountUsername],
    email: [Sel.settingsAccountEmail],
    plan: [Sel.settingsAccountPlan],
    age: [Sel.settingsAccountAge, "#age"]
  };
  var MARKS = {
    avatar: "data-bloom-settings-avatar",
    name: "data-bloom-settings-name",
    username: "data-bloom-settings-username",
    email: "data-bloom-settings-email",
    plan: "data-bloom-settings-plan",
    age: "data-bloom-settings-age"
  };
  var users = 0;
  var unwatch3;
  function setMark2(root4, name, el) {
    for (const stale of root4.querySelectorAll(`[${name}]`)) if (stale !== el) stale.removeAttribute(name);
    if (el && !el.hasAttribute(name)) el.setAttribute(name, "");
  }
  function settingsShell() {
    const nav = document.querySelector(Sel.settingsNav);
    if (nav && !nav.closest("[data-bloom]")) {
      return nav.closest("aside")?.parentElement ?? nav.parentElement;
    }
    return [...document.querySelectorAll("[role=dialog], [role=alertdialog], dialog")].find((el) => {
      if (el.closest("[data-bloom]")) return false;
      const label = el.getAttribute("aria-label") || "";
      const labelled = el.getAttribute("aria-labelledby");
      const title = labelled ? normalizeText(document.getElementById(labelled)?.textContent ?? "") : "";
      const heading2 = [...el.querySelectorAll("h1, h2, [role=heading]")].map((node) => normalizeText(node.textContent ?? "")).find((text) => SETTINGS_TITLE.test(text) || ACCOUNT_TITLE.test(text));
      return SETTINGS_TITLE.test(normalizeText(label)) || SETTINGS_TITLE.test(title) || !!heading2;
    }) ?? null;
  }
  function byIds(ids) {
    for (const selector of ids) {
      const el = document.querySelector(selector);
      if (el instanceof HTMLElement && !el.closest("[data-bloom]")) return el;
    }
    return null;
  }
  function accountPanel(shell) {
    const heading2 = [...shell.querySelectorAll("h1, h2, [role=heading]")].find((el) => ACCOUNT_TITLE.test(normalizeText(el.textContent ?? "")) && !el.closest(Sel.settingsNav));
    if (heading2) return heading2.closest("form, [role=tabpanel], main") ?? heading2.parentElement ?? shell;
    const found = [...FIELD_IDS.name, ...FIELD_IDS.username, ...FIELD_IDS.email, ...FIELD_IDS.plan, ...FIELD_IDS.age].map((id) => byIds([id])).filter((el) => !!el && shell.contains(el));
    if (!found.length) return null;
    let parent = found[0];
    while (parent && parent !== shell && !found.every((el) => parent.contains(el))) parent = parent.parentElement;
    return parent ?? shell;
  }
  function identityValue(root4, kind) {
    const input = root4.querySelector("input:not([type=hidden]):not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]), textarea, [contenteditable=true]");
    if (input && !input.closest("[data-bloom]")) return input;
    const leaves = textLeaves(root4).filter((leaf) => !leaf.closest(".sr-only"));
    if (kind === "email") {
      const email = leaves.find((leaf) => EMAIL2.test(leaf.textContent ?? ""));
      if (email) return email;
    }
    const value = leaves.find((leaf) => !LABELS[kind].test(normalizeText(leaf.textContent ?? "")));
    return value ?? leaves.at(-1) ?? root4;
  }
  function labeledValue(panel3, kind) {
    const label = textLeaves(panel3).find((leaf) => LABELS[kind].test(normalizeText(leaf.textContent ?? "")));
    if (!label) return null;
    const row3 = label.closest("section, li, tr, [class*='row']") ?? label.parentElement;
    return row3 ? identityValue(row3, kind) : null;
  }
  function accountAvatar(panel3) {
    const image = panel3.querySelector("img:not([data-bloom] img)");
    if (!(image instanceof HTMLElement)) {
      const initials = [...panel3.querySelectorAll("[class*=rounded-full]")].find((el) => !el.closest("[data-bloom]") && normalizeText(el.textContent ?? "").length > 0 && normalizeText(el.textContent ?? "").length <= 3);
      return initials ?? null;
    }
    const round = image.closest("[class*=rounded-full]");
    return round instanceof HTMLElement && panel3.contains(round) ? round : image;
  }
  function markSettingsAccount() {
    const root4 = document.documentElement;
    const shell = settingsShell();
    const panel3 = shell ? accountPanel(shell) : null;
    if (!panel3) {
      for (const name of Object.values(MARKS)) setMark2(root4, name, null);
      return;
    }
    const value = (kind, ids) => {
      const el = byIds(ids);
      if (el && (panel3.contains(el) || el.contains(panel3) || shell?.contains(el))) return identityValue(el, kind);
      return labeledValue(panel3, kind);
    };
    setMark2(root4, MARKS.avatar, accountAvatar(panel3));
    setMark2(root4, MARKS.name, value("name", FIELD_IDS.name));
    setMark2(root4, MARKS.username, value("username", FIELD_IDS.username));
    setMark2(root4, MARKS.email, value("email", FIELD_IDS.email));
    setMark2(root4, MARKS.plan, value("plan", FIELD_IDS.plan));
    setMark2(root4, MARKS.age, value("age", FIELD_IDS.age));
  }
  function mark2(mutations) {
    if (!hostMutations(mutations)) return;
    for (const chip of profileChips2()) markIdentity(chip, "profile");
    const menu = accountMenu2();
    if (menu) markIdentity(menu, "menu");
    markSettingsAccount();
  }
  function useIdentityMarks() {
    users++;
    let active5 = true;
    void whenBody().then(() => {
      if (active5 && users && !unwatch3) unwatch3 = watchBody(mark2);
    });
    return () => {
      if (!active5) return;
      active5 = false;
      if (--users) return;
      unwatch3?.();
      unwatch3 = void 0;
    };
  }

  var identity_exports2 = {};
  __export(identity_exports2, {
    markSettingsAccount: () => markSettingsAccount2,
    useIdentityMarks: () => useIdentityMarks2
  });
  var EMAIL3 = /\S+@\S+\.\S+/;
  var SETTINGS_TITLE2 = /^(?:settings|设置|設定)$/i;
  var ACCOUNT_TITLE2 = /^(?:account|profile|账户|帳戶|账号|帳號|个人资料|個人資料)$/i;
  var LABELS2 = {
    name: /^(?:name|姓名|名称|顯示名稱|显示名称)$/i,
    username: /^(?:username|user name|用户名|用戶名|使用者名稱)$/i,
    email: /^(?:email|e-mail|邮箱|電子郵件|电子邮箱)$/i,
    plan: /^(?:plan|套餐|方案|订阅|訂閱)$/i,
    age: /^(?:age|birth year|date of birth|年龄|年齡|出生年份|出生日期|age verification|年龄验证|年齡驗證)$/i
  };
  var FIELD_IDS2 = {
    name: [Sel2.settingsAccountName],
    username: [Sel2.settingsAccountUsername],
    email: [Sel2.settingsAccountEmail],
    plan: [Sel2.settingsAccountPlan],
    age: [Sel2.settingsAccountAge, "#age"]
  };
  var MARKS2 = {
    avatar: "data-bloom-settings-avatar",
    name: "data-bloom-settings-name",
    username: "data-bloom-settings-username",
    email: "data-bloom-settings-email",
    plan: "data-bloom-settings-plan",
    age: "data-bloom-settings-age"
  };
  var users2 = 0;
  var unwatch4;
  function setMark3(root4, name, el) {
    for (const stale of root4.querySelectorAll(`[${name}]`)) if (stale !== el) stale.removeAttribute(name);
    if (el && !el.hasAttribute(name)) el.setAttribute(name, "");
  }
  function settingsShell2() {
    const nav = document.querySelector(Sel2.settingsNav);
    if (nav && !nav.closest("[data-bloom]")) {
      return nav.closest("aside")?.parentElement ?? nav.parentElement;
    }
    return [...document.querySelectorAll("[role=dialog], [role=alertdialog], dialog")].find((el) => {
      if (el.closest("[data-bloom]")) return false;
      const label = el.getAttribute("aria-label") || "";
      const labelled = el.getAttribute("aria-labelledby");
      const title = labelled ? normalizeText(document.getElementById(labelled)?.textContent ?? "") : "";
      const heading2 = [...el.querySelectorAll("h1, h2, [role=heading]")].map((node) => normalizeText(node.textContent ?? "")).find((text) => SETTINGS_TITLE2.test(text) || ACCOUNT_TITLE2.test(text));
      return SETTINGS_TITLE2.test(normalizeText(label)) || SETTINGS_TITLE2.test(title) || !!heading2;
    }) ?? null;
  }
  function byIds2(ids) {
    for (const selector of ids) {
      const el = document.querySelector(selector);
      if (el instanceof HTMLElement && !el.closest("[data-bloom]")) return el;
    }
    return null;
  }
  function accountPanel2(shell) {
    const heading2 = [...shell.querySelectorAll("h1, h2, [role=heading]")].find((el) => ACCOUNT_TITLE2.test(normalizeText(el.textContent ?? "")) && !el.closest(Sel2.settingsNav));
    if (heading2) return heading2.closest("form, [role=tabpanel], main") ?? heading2.parentElement ?? shell;
    const found = [...FIELD_IDS2.name, ...FIELD_IDS2.username, ...FIELD_IDS2.email, ...FIELD_IDS2.plan, ...FIELD_IDS2.age].map((id) => byIds2([id])).filter((el) => !!el && shell.contains(el));
    if (!found.length) return null;
    let parent = found[0];
    while (parent && parent !== shell && !found.every((el) => parent.contains(el))) parent = parent.parentElement;
    return parent ?? shell;
  }
  function identityValue2(root4, kind) {
    const input = root4.querySelector("input:not([type=hidden]):not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]), textarea, [contenteditable=true]");
    if (input && !input.closest("[data-bloom]")) return input;
    const leaves = textLeaves(root4).filter((leaf) => !leaf.closest(".sr-only"));
    if (kind === "email") {
      const email = leaves.find((leaf) => EMAIL3.test(leaf.textContent ?? ""));
      if (email) return email;
    }
    const value = leaves.find((leaf) => !LABELS2[kind].test(normalizeText(leaf.textContent ?? "")));
    return value ?? leaves.at(-1) ?? root4;
  }
  function labeledValue2(panel3, kind) {
    const label = textLeaves(panel3).find((leaf) => LABELS2[kind].test(normalizeText(leaf.textContent ?? "")));
    if (!label) return null;
    const row3 = label.closest("section, li, tr, [class*='row']") ?? label.parentElement;
    return row3 ? identityValue2(row3, kind) : null;
  }
  function accountAvatar2(panel3) {
    const image = panel3.querySelector("img:not([data-bloom] img)");
    if (!(image instanceof HTMLElement)) {
      const initials = [...panel3.querySelectorAll("[class*=rounded-full]")].find((el) => !el.closest("[data-bloom]") && normalizeText(el.textContent ?? "").length > 0 && normalizeText(el.textContent ?? "").length <= 3);
      return initials ?? null;
    }
    const round = image.closest("[class*=rounded-full]");
    return round instanceof HTMLElement && panel3.contains(round) ? round : image;
  }
  function markSettingsAccount2() {
    const root4 = document.documentElement;
    const shell = settingsShell2();
    const panel3 = shell ? accountPanel2(shell) : null;
    if (!panel3) {
      for (const name of Object.values(MARKS2)) setMark3(root4, name, null);
      return;
    }
    const value = (kind, ids) => {
      const el = byIds2(ids);
      if (el && (panel3.contains(el) || el.contains(panel3) || shell?.contains(el))) return identityValue2(el, kind);
      return labeledValue2(panel3, kind);
    };
    setMark3(root4, MARKS2.avatar, accountAvatar2(panel3));
    setMark3(root4, MARKS2.name, value("name", FIELD_IDS2.name));
    setMark3(root4, MARKS2.username, value("username", FIELD_IDS2.username));
    setMark3(root4, MARKS2.email, value("email", FIELD_IDS2.email));
    setMark3(root4, MARKS2.plan, value("plan", FIELD_IDS2.plan));
    setMark3(root4, MARKS2.age, value("age", FIELD_IDS2.age));
  }
  function mark3(mutations) {
    if (!hostMutations(mutations)) return;
    for (const chip of profileChips()) markIdentity(chip, "profile");
    const menu = accountMenu();
    if (menu) markIdentity(menu, "menu");
    markSettingsAccount2();
  }
  function useIdentityMarks2() {
    users2++;
    let active5 = true;
    void whenBody().then(() => {
      if (active5 && users2 && !unwatch4) unwatch4 = watchBody(mark3);
    });
    return () => {
      if (!active5) return;
      active5 = false;
      if (--users2) return;
      unwatch4?.();
      unwatch4 = void 0;
    };
  }

  var impl11 = () => pickHost(identity_exports2, identity_exports);
  var markSettingsAccount3 = bridgeValue(() => impl11().markSettingsAccount, markSettingsAccount2);
  var useIdentityMarks3 = bridgeValue(() => impl11().useIdentityMarks, useIdentityMarks2);

  var cl6 = classNameFactory("bloom-csi-");
  var OUTPUT_PX = 256;
  var PREVIEW_PX = 160;
  var MIN_ZOOM = 1;
  var MAX_ZOOM = 4;
  var ZOOM_STEP = 0.1;
  var WHEEL_FACTOR = 15e-4;
  var BAKE_DELAY_MS = 250;
  function readDataUrl(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(blob);
    });
  }
  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("Image failed to load"));
      img.src = src;
    });
  }
  function clampCrop(img, crop) {
    const scale = Math.max(1 / img.naturalWidth, 1 / img.naturalHeight) * crop.zoom;
    const halfX = 1 / (2 * img.naturalWidth * scale);
    const halfY = 1 / (2 * img.naturalHeight * scale);
    return { zoom: crop.zoom, x: clamp(crop.x, halfX, 1 - halfX), y: clamp(crop.y, halfY, 1 - halfY) };
  }
  function draw(canvas, img, crop) {
    const size = canvas.width;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const scale = Math.max(size / img.naturalWidth, size / img.naturalHeight) * crop.zoom;
    ctx.clearRect(0, 0, size, size);
    ctx.drawImage(img, size / 2 - crop.x * img.naturalWidth * scale, size / 2 - crop.y * img.naturalHeight * scale, img.naturalWidth * scale, img.naturalHeight * scale);
  }
  function bake(img, crop) {
    const canvas = h4("canvas");
    canvas.width = canvas.height = OUTPUT_PX;
    draw(canvas, img, crop);
    return canvas.toDataURL("image/png");
  }
  function avatarCropper(host2) {
    let img = null;
    let crop = { x: settings8.store.cropX, y: settings8.store.cropY, zoom: settings8.store.cropZoom };
    let bakeTimer;
    const canvas = h4("canvas", { class: cl6("canvas"), attrs: { "aria-label": "Avatar crop. Drag to move, scroll to zoom." } });
    canvas.width = canvas.height = PREVIEW_PX * devicePixelRatio;
    const status = h4("div", { class: `bloom-muted ${cl6("status")}` });
    const zoomHost = h4("div", { class: cl6("zoom") });
    const file = h4("input", { attrs: { type: "file", accept: "image/*", hidden: "" } });
    function update2(next, persist = true) {
      if (!img) return;
      crop = clampCrop(img, next);
      draw(canvas, img, crop);
      if (!persist) return;
      clearTimeout(bakeTimer);
      bakeTimer = setTimeout(() => {
        if (!img) return;
        settings8.store.cropX = crop.x;
        settings8.store.cropY = crop.y;
        settings8.store.cropZoom = crop.zoom;
        settings8.store.avatarUrl = bake(img, crop);
      }, BAKE_DELAY_MS);
    }
    function renderZoom() {
      zoomHost.replaceChildren(slider(crop.zoom, MIN_ZOOM, MAX_ZOOM, ZOOM_STEP, "×", (zoom) => update2({ ...crop, zoom })));
    }
    async function setSource(source, fresh) {
      status.textContent = "";
      try {
        img = await loadImage(source);
        if (fresh) {
          settings8.store.avatarSource = source;
          crop = { x: 0.5, y: 0.5, zoom: MIN_ZOOM };
        }
        host2.classList.add(cl6("has-image"));
        renderZoom();
        update2(crop, fresh);
      } catch {
        status.textContent = "Couldn't load that image. Download it and choose the file instead.";
      }
    }
    const loadBlob = (blob) => {
      if (blob?.type.startsWith("image/")) void readDataUrl(blob).then((url) => setSource(url, true));
    };
    file.addEventListener("change", () => loadBlob(file.files?.[0]));
    canvas.addEventListener("wheel", (event) => {
      if (!img) return;
      event.preventDefault();
      update2({ ...crop, zoom: clamp(crop.zoom * (1 - event.deltaY * WHEEL_FACTOR), MIN_ZOOM, MAX_ZOOM) });
      renderZoom();
    }, { passive: false });
    canvas.addEventListener("pointerdown", (down) => {
      if (!img) return;
      canvas.setPointerCapture(down.pointerId);
      const start = { ...crop };
      const rect = canvas.getBoundingClientRect();
      const move = (event) => {
        if (!img) return;
        const scale = Math.max(rect.width / img.naturalWidth, rect.height / img.naturalHeight) * crop.zoom;
        update2({ ...crop, x: start.x - (event.clientX - down.clientX) / (img.naturalWidth * scale), y: start.y - (event.clientY - down.clientY) / (img.naturalHeight * scale) });
      };
      canvas.addEventListener("pointermove", move);
      canvas.addEventListener("pointerup", () => canvas.removeEventListener("pointermove", move), { once: true });
    });
    const root4 = h4(
      "div",
      {
        class: cl6("cropper"),
        attrs: { tabindex: "0" },
        on: {
          paste: (event) => loadBlob([...event.clipboardData?.files ?? []].find((item) => item.type.startsWith("image/"))),
          dragover: (event) => event.preventDefault(),
          drop: (event) => {
            event.preventDefault();
            loadBlob(event.dataTransfer?.files[0]);
          }
        }
      },
      h4("div", { class: cl6("stage") }, canvas),
      h4(
        "div",
        { class: cl6("controls") },
        textInput("", (url) => url.trim() && void setSource(url.trim(), true), "https://… or data:image/…", "url"),
        h4(
          "div",
          { class: cl6("buttons") },
          button("Choose file", () => file.click()),
          button("Reset crop", () => {
            update2({ x: 0.5, y: 0.5, zoom: MIN_ZOOM });
            renderZoom();
          }),
          button("Clear", () => {
            img = null;
            host2.classList.remove(cl6("has-image"));
            canvas.getContext("2d")?.clearRect(0, 0, canvas.width, canvas.height);
            zoomHost.replaceChildren();
            settings8.store.avatarUrl = "";
            settings8.store.avatarSource = "";
          }, "danger")
        ),
        zoomHost,
        status,
        file
      )
    );
    host2.append(root4);
    if (settings8.store.avatarSource) void setSource(settings8.store.avatarSource, false);
    return () => {
      clearTimeout(bakeTimer);
      host2.replaceChildren();
    };
  }

  var styles_css_default3 = "/*\n * Bloom++, a modification for chatgpt.com\n * Copyright (c) 2026 Bloom contributors\n * SPDX-License-Identifier: GPL-3.0-or-later\n */\n\n[data-bloom-csi-avatar] {\n    border-radius: 50% !important;\n    background: var(--bloom-csi-url) center / cover no-repeat !important;\n    color: transparent !important;\n}\n\nimg[data-bloom-csi-avatar] {\n    object-position: -99999px 0 !important;\n}\n\n[data-bloom-csi-avatar] > * {\n    visibility: hidden !important;\n}\n\n[data-bloom-csi-sized] {\n    flex: none !important;\n    width: var(--bloom-csi-size) !important;\n    min-width: var(--bloom-csi-size) !important;\n    height: var(--bloom-csi-size) !important;\n}\n\n.bloom-csi-cropper {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 1rem;\n    outline: none;\n}\n\n.bloom-csi-stage {\n    flex: none;\n    width: 10rem;\n    height: 10rem;\n    overflow: hidden;\n    border: 1px dashed var(--bloom-border);\n    border-radius: 50%;\n    background: var(--bloom-hover);\n}\n\n.bloom-csi-canvas {\n    display: block;\n    width: 100%;\n    height: 100%;\n    cursor: grab;\n    touch-action: none;\n}\n\n.bloom-csi-canvas:active {\n    cursor: grabbing;\n}\n\n.bloom-csi-controls {\n    display: flex;\n    flex: 1;\n    flex-direction: column;\n    gap: 0.5rem;\n    min-width: 12rem;\n}\n\n.bloom-csi-buttons {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 0.375rem;\n}\n\n.bloom-csi-status {\n    font-size: 0.75rem;\n}\n";

  var AVATAR = "data-bloom-csi-avatar";
  var SIZED = "data-bloom-csi-sized";
  var NAMED = "[data-bloom-text]:is([data-bloom-profile-name], [data-bloom-menu-name])";
  var RAIL_AVATAR_PX = 32;
  var settings8 = definePluginSettings({
    displayName: { type: "string" /* STRING */, description: "Name shown in the sidebar. Leave empty to keep yours.", default: "", placeholder: "Display name" },
    avatarSize: { type: "slider" /* SLIDER */, description: "Avatar size in the expanded sidebar.", min: 24, max: 64, default: 40, unit: "px" },
    applyToMenu: { type: "boolean" /* BOOLEAN */, description: "Also use them at the top of the account menu.", default: true },
    cropper: { type: "component" /* COMPONENT */, description: "Paste, drop or choose an image, then drag and zoom to crop it.", render: (host2) => avatarCropper(host2) },
    avatarUrl: { type: "custom" /* CUSTOM */, default: "" },
    avatarSource: { type: "custom" /* CUSTOM */, default: "" },
    cropX: { type: "custom" /* CUSTOM */, default: 0.5 },
    cropY: { type: "custom" /* CUSTOM */, default: 0.5 },
    cropZoom: { type: "custom" /* CUSTOM */, default: 1 }
  });
  var unsubscribers5 = [];
  function unmark(el) {
    el.removeAttribute(AVATAR);
    el.removeAttribute(SIZED);
  }
  function targets(kind) {
    const scopes2 = settings8.store.applyToMenu ? ["profile", "menu"] : ["profile"];
    return scopes2.flatMap((scope) => [...document.querySelectorAll(`[data-bloom-${scope}-${kind}]`)]);
  }
  function apply(mutations = []) {
    if (!hostMutations(mutations)) return;
    const name = settings8.store.displayName.trim() || null;
    const avatar = !!settings8.store.avatarUrl;
    const names = new Set(name ? targets("name") : []);
    for (const el of document.querySelectorAll(NAMED)) if (!names.has(el)) overlayText(el, null);
    for (const el of names) overlayText(el, name);
    const wanted = new Set(avatar ? targets("avatar") : []);
    for (const el of document.querySelectorAll(`[${AVATAR}]`)) if (!wanted.has(el)) unmark(el);
    for (const el of wanted) {
      if (!el.hasAttribute(AVATAR)) el.setAttribute(AVATAR, "");
      el.toggleAttribute(SIZED, !el.closest('[role="menu"]'));
    }
  }
  function css2() {
    const url = settings8.store.avatarUrl;
    return url ? `:root{--bloom-csi-url:url("${url.replaceAll(/["\\\n]/g, "")}");--bloom-csi-size:${settings8.store.avatarSize}px}:is(${Sel3.rail}, ${Sel3.oldRail}) [${SIZED}]{--bloom-csi-size:${RAIL_AVATAR_PX}px}` : "";
  }
  var customSidebarIdentity_default = definePlugin({
    name: "CustomSidebarIdentity",
    description: "Use your own avatar and display name in the sidebar. Only you see it.",
    authors: ["Bloom contributors"],
    tags: ["ui"],
    icon: "user",
    settings: settings8,
    styles: () => `${css2()}
${styles_css_default3}`,
    start() {
      unsubscribers5 = [useIdentityMarks3(), watchBody(apply)];
    },
    stop() {
      for (const unsubscribe of unsubscribers5) unsubscribe();
      for (const el of document.querySelectorAll(`[${AVATAR}]`)) unmark(el);
      for (const el of document.querySelectorAll(NAMED)) overlayText(el, null);
    },
    onSettingsChange() {
      apply();
    }
  });

  var cl7 = classNameFactory("bloom-greeting-");
  var MAX_GREETINGS = 30;
  var MAX_CHARS = 100;
  function greetingsEditor(host2) {
    let editing = -1;
    const input = h4("textarea", { class: `bloom-input ${cl7("input")}`, attrs: { "maxlength": String(MAX_CHARS), "rows": "2", "placeholder": "New greeting", "aria-label": "Greeting text" } });
    const save5 = button("Add", commit);
    const list2 = h4("div", { class: cl7("list") });
    function commit() {
      const text = input.value.trim().slice(0, MAX_CHARS);
      if (!text) return;
      const current5 = [...settings9.store.greetings];
      if (editing >= 0) current5[editing] = text;
      else if (current5.length < MAX_GREETINGS) current5.push(text);
      settings9.store.greetings = current5;
      editing = -1;
      input.value = "";
      render8();
    }
    function render8() {
      const { greetings: greetings2 } = settings9.store;
      save5.textContent = editing >= 0 ? "Save" : "Add";
      save5.disabled = editing < 0 && greetings2.length >= MAX_GREETINGS;
      list2.replaceChildren(...greetings2.length ? greetings2.map((text, index) => h4(
        "div",
        { class: cl7("row", index === editing ? "row-editing" : "row-idle") },
        h4("div", { class: cl7("text"), text }),
        iconButton("edit", "Edit", () => {
          editing = index;
          input.value = text;
          input.focus();
          render8();
        }),
        iconButton("trash", "Delete", () => {
          settings9.store.greetings = greetings2.filter((_3, i3) => i3 !== index);
          if (editing === index) editing = -1;
          render8();
        })
      )) : [h4("div", { class: "bloom-muted", text: "No greetings. The official heading stays." })]);
    }
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) commit();
    });
    host2.append(h4("div", { class: cl7("editor") }, list2, h4("div", { class: cl7("form") }, input, save5)));
    render8();
    const unsubscribe = onSettingChange((plugin, key) => plugin === "GreetingCustomizer" && key === "greetings" && render8());
    return () => {
      unsubscribe();
      host2.replaceChildren();
    };
  }

  var styles_css_default4 = "/*\n * Bloom++, a modification for chatgpt.com\n * Copyright (c) 2026 Bloom contributors\n * SPDX-License-Identifier: GPL-3.0-or-later\n */\n\n.bloom-greeting-editor {\n    display: flex;\n    flex-direction: column;\n    gap: 0.5rem;\n}\n\n.bloom-greeting-list {\n    display: flex;\n    flex-direction: column;\n    gap: 0.25rem;\n}\n\n.bloom-greeting-row {\n    display: flex;\n    align-items: flex-start;\n    gap: 0.25rem;\n    padding: 0.25rem 0.25rem 0.25rem 0.625rem;\n    border-radius: 0.5rem;\n    background: var(--bloom-hover);\n}\n\n.bloom-greeting-row-editing {\n    outline: 1px solid var(--bloom-accent);\n}\n\n.bloom-greeting-text {\n    flex: 1;\n    padding-block: 0.25rem;\n    white-space: pre-wrap;\n    overflow-wrap: anywhere;\n}\n\n.bloom-greeting-form {\n    display: flex;\n    align-items: flex-end;\n    gap: 0.5rem;\n}\n\n.bloom-greeting-input {\n    flex: 1;\n    resize: vertical;\n}\n\n[data-bloom-placeholder] {\n    position: relative;\n}\n\n[data-bloom-placeholder]::before {\n    position: absolute;\n    top: 0;\n    left: 0;\n    max-width: 100%;\n    overflow: hidden;\n    color: var(--bloom-fg-3);\n    content: attr(data-bloom-placeholder);\n    pointer-events: none;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n}\n\n[data-bloom-placeholder] [data-placeholder]::before {\n    content: none !important;\n}\n";

  var ATTR = "data-bloom-greeting";
  var SECOND_MS = 1e3;
  var DEFAULT_GREETINGS = [
    "Ask not what your country can do for you\n— ask what you can do for your country.",
    "It always seems impossible until it is done.",
    "The best way to predict the future is to create it."
  ];
  var settings9 = definePluginSettings({
    mode: {
      type: "select" /* SELECT */,
      description: "When the greeting changes.",
      options: [
        { label: "Each visit to home", value: "refresh" },
        { label: "Timer while on home", value: "interval" },
        { label: "Click the greeting", value: "manual" }
      ],
      default: "refresh"
    },
    order: {
      type: "select" /* SELECT */,
      description: "Which greeting comes next.",
      options: [{ label: "Sequential", value: "sequential" }, { label: "Random", value: "random" }],
      default: "sequential"
    },
    intervalSec: { type: "slider" /* SLIDER */, description: "Seconds between changes in timer mode.", min: 1, max: 3600, default: 10, unit: "s" },
    heroOnlyOutsideProject: { type: "boolean" /* BOOLEAN */, description: "Outside projects, only replace the home heading. The composer keeps ChatGPT's placeholder.", default: true },
    editor: { type: "component" /* COMPONENT */, description: "Up to 30 greetings, 100 characters each.", render: (host2) => greetingsEditor(host2) },
    greetings: { type: "custom" /* CUSTOM */, default: DEFAULT_GREETINGS },
    index: { type: "custom" /* CUSTOM */, default: -1 },
    lastRandom: { type: "custom" /* CUSTOM */, default: -1 }
  });
  var timer2;
  var unsubscribers6 = [];
  var controller3;
  var onHome = () => isHomePath3() && !isTemporaryChat3();
  var oneLine = (text) => text.replaceAll(/\s*\n\s*/g, " ").trim();
  var greetings = () => settings9.store.greetings.filter((text) => typeof text === "string" && text.trim());
  function advance() {
    const list2 = greetings();
    if (!list2.length) return;
    if (settings9.store.order === "random" && list2.length > 1) {
      let next = settings9.store.lastRandom;
      while (next === settings9.store.lastRandom) next = Math.floor(Math.random() * list2.length);
      settings9.store.lastRandom = next;
      settings9.store.index = next;
    } else {
      settings9.store.index = (settings9.store.index + 1) % list2.length;
    }
  }
  function heading() {
    return onHome() && composerInput3() ? visible(Sel3.homeHeading) : null;
  }
  function clear() {
    for (const el of document.querySelectorAll(`[${ATTR}]`)) {
      el.removeAttribute(ATTR);
      overlayText(el, null);
    }
  }
  function clearPlaceholder() {
    for (const el of document.querySelectorAll("[data-bloom-placeholder]")) el.removeAttribute("data-bloom-placeholder");
  }
  function paintPlaceholder(text) {
    const input = composerInput3();
    const line = oneLine(text);
    if (!input || !line || readDraft3(input)) {
      clearPlaceholder();
      return;
    }
    if (input.getAttribute("data-bloom-placeholder") !== line) input.setAttribute("data-bloom-placeholder", line);
  }
  function apply2() {
    const list2 = greetings();
    const project = isProjectHome3();
    const home2 = onHome();
    if (!list2.length || !project && !home2) {
      clear();
      clearPlaceholder();
      return;
    }
    if (project) {
      clear();
      paintPlaceholder(list2[0] ?? "");
      return;
    }
    const el = heading();
    if (!el) {
      clear();
    } else {
      if (settings9.store.index < 0 || settings9.store.index >= list2.length) advance();
      el.setAttribute(ATTR, "");
      overlayText(el, list2[Math.max(0, settings9.store.index) % list2.length] ?? "");
    }
    if (settings9.store.heroOnlyOutsideProject) clearPlaceholder();
    else paintPlaceholder(list2[Math.max(0, settings9.store.index) % list2.length] ?? "");
  }
  function schedule() {
    clearInterval(timer2);
    timer2 = void 0;
    if (settings9.store.mode === "interval" && onHome()) {
      timer2 = setInterval(() => {
        advance();
        apply2();
      }, settings9.store.intervalSec * SECOND_MS);
    }
  }
  function onClick3(event) {
    if (settings9.store.mode !== "manual" || !(event.target instanceof Element) || !event.target.closest(`[${ATTR}]`)) return;
    if (getSelection()?.toString()) return;
    advance();
    apply2();
  }
  function onRoute4() {
    if (onHome() && settings9.store.mode === "refresh") advance();
    schedule();
    apply2();
  }
  var greetingCustomizer_default = definePlugin({
    name: "GreetingCustomizer",
    description: "Replace the home heading with your own lines. A project composer shows the first line.",
    authors: ["Bloom contributors"],
    tags: ["ui"],
    icon: "bubble",
    settings: settings9,
    styles: styles_css_default4,
    start() {
      clear();
      clearPlaceholder();
      controller3 = new AbortController();
      document.addEventListener("click", onClick3, { signal: controller3.signal });
      if (onHome() && settings9.store.mode === "refresh") advance();
      schedule();
      unsubscribers6 = [watchBody((mutations) => hostMutations(mutations) && apply2()), onRouteChange3(onRoute4)];
    },
    stop() {
      controller3?.abort();
      for (const unsubscribe of unsubscribers6) unsubscribe();
      clearInterval(timer2);
      clear();
      clearPlaceholder();
    },
    onSettingsChange(key) {
      if (key === "mode" || key === "intervalSec") schedule();
      apply2();
    }
  });

  var cl8 = classNameFactory("bloom-history-");
  var PAGE_SIZE = 10;
  var CLEAR_CONFIRM_MS = 3e3;
  function historyManager(host2, onUse) {
    let query2 = "";
    let page2 = 0;
    const expanded = /* @__PURE__ */ new Set();
    const search2 = h4("input", { class: "bloom-input", attrs: { "type": "search", "placeholder": "Search history...", "aria-label": "Search history" } });
    const list2 = h4("div", { class: cl8("list") });
    const pager = h4("div", { class: cl8("pager") });
    let armed2;
    const clear3 = button("Clear all", () => {
      if (!armed2) {
        clear3.textContent = "Click again to clear";
        armed2 = setTimeout(() => {
          armed2 = void 0;
          clear3.textContent = "Clear all";
        }, CLEAR_CONFIRM_MS);
        return;
      }
      clearTimeout(armed2);
      armed2 = void 0;
      clear3.textContent = "Clear all";
      saveEntries([]);
    }, "danger");
    function render8() {
      const all = [...settings10.store.entries].toReversed();
      const needle = query2.trim().toLowerCase();
      const matches = needle ? all.filter((entry2) => entry2.toLowerCase().includes(needle)) : all;
      const pages2 = Math.max(1, Math.ceil(matches.length / PAGE_SIZE));
      page2 = Math.min(page2, pages2 - 1);
      const rows = matches.slice(page2 * PAGE_SIZE, (page2 + 1) * PAGE_SIZE).map((entry2) => h4(
        "div",
        { class: cl8("row") },
        h4("button", {
          class: cl8("text", expanded.has(entry2) ? "text-open" : "text-closed"),
          text: entry2,
          title: expanded.has(entry2) ? "Collapse" : "Expand",
          attrs: { type: "button" },
          on: {
            click: () => {
              if (!expanded.delete(entry2)) expanded.add(entry2);
              render8();
            }
          }
        }),
        onUse && iconButton("edit", "Use", () => onUse(entry2)),
        iconButton("copy", "Copy", () => void copyToClipboard(entry2)),
        iconButton("trash", "Delete", () => saveEntries(settings10.store.entries.filter((item) => item !== entry2)))
      ));
      list2.replaceChildren(...rows.length ? rows : [h4("div", { class: "bloom-muted", text: needle ? "No matching prompts." : "No saved prompts yet." })]);
      pager.replaceChildren(
        h4("span", { class: "bloom-muted", text: `${matches.length} ${needle ? "matching" : "saved"} · page ${page2 + 1} of ${pages2}` }),
        button("Previous", () => {
          page2--;
          render8();
        }),
        button("Next", () => {
          page2++;
          render8();
        }),
        clear3
      );
      const [prev, next] = pager.querySelectorAll("button");
      prev.disabled = page2 === 0;
      next.disabled = page2 >= pages2 - 1;
      clear3.disabled = !all.length;
    }
    search2.addEventListener("input", () => {
      query2 = search2.value;
      page2 = 0;
      render8();
    });
    host2.append(h4("div", { class: cl8("manager") }, search2, list2, pager));
    render8();
    const unsubscribe = onSettingChange((plugin, key) => plugin === "InputHistory" && key === "entries" && render8());
    return () => {
      unsubscribe();
      clearTimeout(armed2);
      host2.replaceChildren();
    };
  }

  var styles_css_default5 = "/*\n * Bloom++, a modification for chatgpt.com\n * Copyright (c) 2026 Bloom contributors\n * SPDX-License-Identifier: GPL-3.0-or-later\n */\n\n.bloom-history-hud {\n    position: fixed;\n    z-index: var(--bloom-z-overlay);\n    display: flex;\n    align-items: center;\n    gap: 0.375rem;\n    padding: 0.125rem 0.5rem 0.125rem 0.625rem;\n    border: 1px solid var(--bloom-border);\n    border-radius: 9999px;\n    background: var(--bloom-surface);\n    box-shadow: var(--bloom-shadow);\n    color: var(--bloom-fg-2);\n    font-size: 0.75rem;\n    font-variant-numeric: tabular-nums;\n    transform: translate(-50%, calc(-100% - 0.5rem));\n}\n\n.bloom-history-hud-count,\n.bloom-history-hud-x {\n    padding: 0;\n    border: 0;\n    background: transparent;\n    color: inherit;\n    font: inherit;\n    cursor: pointer;\n}\n\n.bloom-history-hud-x {\n    line-height: 1;\n}\n\n.bloom-history-hud-count:hover,\n.bloom-history-hud-x:hover {\n    color: var(--bloom-fg);\n}\n\n.bloom-root.bloom-history-backdrop,\n.bloom-root[popover].bloom-history-backdrop {\n    position: fixed;\n    inset: 0;\n    z-index: var(--bloom-z-overlay);\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    padding: 1rem;\n    background: #0006;\n}\n\n.bloom-history-dialog {\n    display: flex;\n    flex-direction: column;\n    gap: 0.75rem;\n    width: min(36rem, 100%);\n    max-height: min(40rem, 100%);\n    padding: 1.25rem;\n    border: 1px solid var(--bloom-border);\n    border-radius: 1rem;\n    background: var(--bloom-surface);\n    box-shadow: var(--bloom-shadow);\n    color: var(--bloom-fg);\n}\n\n.bloom-history-dialog-header {\n    display: flex;\n    align-items: center;\n    gap: 0.75rem;\n}\n\n.bloom-history-dialog-title {\n    flex: 1;\n    margin: 0;\n    font-size: 1rem;\n    font-weight: 600;\n}\n\n.bloom-history-dialog-body {\n    min-height: 0;\n    overflow-y: auto;\n}\n\n.bloom-history-manager {\n    display: flex;\n    flex-direction: column;\n    gap: 0.5rem;\n}\n\n.bloom-history-list {\n    display: flex;\n    flex-direction: column;\n    gap: 0.25rem;\n}\n\n.bloom-history-row {\n    display: flex;\n    align-items: flex-start;\n    gap: 0.25rem;\n    padding: 0.25rem 0.25rem 0.25rem 0.5rem;\n    border-radius: 0.5rem;\n    background: var(--bloom-hover);\n}\n\n.bloom-history-text {\n    flex: 1;\n    min-width: 0;\n    padding-block: 0.25rem;\n    text-align: start;\n    overflow-wrap: anywhere;\n}\n\n.bloom-history-text-closed {\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n}\n\n.bloom-history-text-open {\n    white-space: pre-wrap;\n}\n\n.bloom-history-pager {\n    display: flex;\n    flex-wrap: wrap;\n    align-items: center;\n    gap: 0.5rem;\n}\n\n.bloom-history-pager > span {\n    flex: 1;\n    font-size: 0.75rem;\n}\n";

  var cl9 = classNameFactory("bloom-history-");
  var DEDUPE_MS = 2e3;
  var settings10 = definePluginSettings({
    maxEntries: { type: "slider" /* SLIDER */, description: "How many sent prompts to keep.", min: 10, max: 500, step: 10, default: 100 },
    manager: { type: "component" /* COMPONENT */, description: "Search, copy or delete saved prompts.", render: (host2) => historyManager(host2) },
    entries: { type: "custom" /* CUSTOM */, default: [] }
  });
  var browsing = null;
  var lastRecord = { text: "", at: 0 };
  var hud = null;
  var dialog = null;
  var controller4;
  var entries2 = () => settings10.store.entries.filter((entry2) => typeof entry2 === "string");
  function saveEntries(next) {
    settings10.store.entries = next.slice(-settings10.store.maxEntries);
  }
  function record(text) {
    const trimmed = text.trim();
    if (!trimmed) return;
    const now2 = Date.now();
    if (trimmed === lastRecord.text && now2 - lastRecord.at < DEDUPE_MS) return;
    lastRecord = { text: trimmed, at: now2 };
    saveEntries([...entries2().filter((entry2) => entry2 !== trimmed), trimmed]);
  }
  function keepFocus(event) {
    event.preventDefault();
  }
  function hudElement() {
    const count2 = h4("button", { class: cl9("hud-count"), attrs: { type: "button" }, on: { mousedown: keepFocus, click: openHistory } });
    const exit = h4("button", { class: cl9("hud-x"), text: "×", attrs: { "type": "button", "aria-label": "Exit history" }, on: { mousedown: keepFocus, click: cancelBrowsing } });
    return h4("div", { class: `bloom-root ${cl9("hud")}`, attrs: { "data-bloom": "history-hud", "role": "group", "aria-live": "polite", "aria-label": "Input history" } }, count2, exit);
  }
  function showHud(index, total) {
    const input = composerInput3();
    if (!input || dialog) return;
    hud ??= hudElement();
    const label = `${index + 1} / ${total}`;
    const count2 = hud.querySelector(`.${cl9("hud-count")}`);
    count2?.replaceChildren(label);
    count2?.setAttribute("aria-label", `Show input history (${label})`);
    const box = (input.closest("form") ?? input).getBoundingClientRect();
    hud.style.left = `${box.left + box.width / 2}px`;
    hud.style.top = `${box.top}px`;
    if (!hud.isConnected) document.body.append(hud);
  }
  function endBrowsing() {
    browsing = null;
    hud?.remove();
  }
  function cancelBrowsing() {
    if (browsing) writeDraft3(browsing.draft);
    endBrowsing();
    composerInput3()?.focus();
  }
  function show3(index) {
    const list2 = entries2();
    if (!browsing) return;
    const text = list2[index];
    browsing.index = index;
    browsing.shown = text;
    writeDraft3(text);
    showHud(list2.length - 1 - index, list2.length);
  }
  function step(direction) {
    const list2 = entries2();
    if (!list2.length) return false;
    if (!browsing) {
      if (direction === 1) return false;
      browsing = { index: list2.length, draft: readDraft3(), shown: "" };
    }
    const next = browsing.index + direction;
    if (next < 0) return true;
    if (next >= list2.length) {
      writeDraft3(browsing.draft);
      endBrowsing();
      return true;
    }
    show3(next);
    return true;
  }
  function useEntry(entry2) {
    const index = entries2().indexOf(entry2);
    closeHistory();
    if (index < 0) return;
    browsing ??= { index, draft: readDraft3(), shown: "" };
    show3(index);
    composerInput3()?.focus();
  }
  function closeHistory() {
    if (!dialog) return;
    dialog.release();
    dialog.controller.abort();
    dialog.root.remove();
    dialog = null;
    const list2 = entries2();
    if (browsing && list2[browsing.index] === browsing.shown) showHud(list2.length - 1 - browsing.index, list2.length);
    else browsing = null;
  }
  function openHistory() {
    if (dialog) return;
    hud?.remove();
    const body = h4("div", { class: cl9("dialog-body") });
    const root4 = h4(
      "div",
      { class: `bloom-root ${cl9("backdrop")}`, attrs: { "data-bloom": "history-dialog" }, on: { click: (event) => event.target === event.currentTarget && closeHistory() } },
      h4(
        "div",
        { class: cl9("dialog"), attrs: { "role": "dialog", "aria-modal": "true", "aria-label": "Input history" } },
        h4(
          "div",
          { class: cl9("dialog-header") },
          h4("h2", { class: cl9("dialog-title"), text: "Input history" }),
          iconButton("close", "Close", closeHistory)
        ),
        body
      )
    );
    root4.addEventListener("keydown", (event) => event.stopPropagation());
    const dialogController = new AbortController();
    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
      closeHistory();
    }, { capture: true, signal: dialogController.signal });
    mountOverlay(root4);
    dialog = { root: root4, release: historyManager(body, useEntry), controller: dialogController };
    body.querySelector("input")?.focus();
  }
  function composerFrom(el) {
    if (isComposerInput3(el)) return el;
    return el instanceof HTMLElement ? el.closest(Sel3.composerInput) : null;
  }
  function composerPopupOpen() {
    const root4 = composerInput3()?.closest("[data-chatgpt-composer], [data-codex-composer-root], [data-composer-input], form");
    if (root4?.querySelector('[aria-expanded="true"]')) return true;
    for (const el of document.querySelectorAll('[role="listbox"], [role="menu"], [data-radix-popper-content-wrapper], [cmdk-root], [cmdk-list]')) {
      if (!(el instanceof HTMLElement) || el.closest("[data-bloom]")) continue;
      const style = getComputedStyle(el);
      if (style.display === "none" || style.visibility === "hidden") continue;
      return true;
    }
    return false;
  }
  function onKeydown2(event) {
    if (event.isComposing || event.key === "Process" || event.keyCode === 229) return;
    const input = composerFrom(event.target);
    if (!input) return;
    if (event.key === "Enter" && !event.shiftKey) {
      record(readDraft3(input));
      endBrowsing();
      return;
    }
    if (event.key === "Escape" && browsing) {
      writeDraft3(browsing.draft);
      endBrowsing();
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (composerPopupOpen()) return;
    const line = caretLine3(input);
    const up = event.key === "ArrowUp";
    if (!event.altKey && !(up ? line.first : line.last)) return;
    if (!up && !browsing) return;
    if (step(up ? -1 : 1)) {
      event.preventDefault();
      event.stopPropagation();
    }
  }
  function onInput(event) {
    if (browsing && composerFrom(event.target) && readDraft3() !== browsing.shown.trim()) endBrowsing();
  }
  function onClick4(event) {
    if (event.target instanceof Element && event.target.closest(Sel3.sendButton)) record(readDraft3());
  }
  var inputHistory_default = definePlugin({
    name: "InputHistory",
    description: "Press ↑ and ↓ in the composer to bring back prompts you sent before. Click the counter to browse history.",
    authors: ["Bloom contributors"],
    tags: ["chat"],
    icon: "history",
    enabledByDefault: true,
    settings: settings10,
    styles: styles_css_default5,
    start() {
      for (const node of document.querySelectorAll('[data-bloom="history-hud"], [data-bloom="history-dialog"]')) node.remove();
      hud = null;
      controller4 = new AbortController();
      const { signal } = controller4;
      document.addEventListener("keydown", onKeydown2, { capture: true, signal });
      document.addEventListener("input", onInput, { capture: true, signal });
      document.addEventListener("click", onClick4, { capture: true, signal });
      document.addEventListener("submit", () => record(readDraft3()), { capture: true, signal });
    },
    stop() {
      controller4?.abort();
      closeHistory();
      endBrowsing();
      for (const node of document.querySelectorAll('[data-bloom="history-hud"]')) node.remove();
      hud = null;
    },
    onSettingsChange(key) {
      if (key === "maxEntries") saveEntries(entries2());
    }
  });

  var styles_css_default6 = '/*\n * Bloom++, a modification for chatgpt.com\n * Copyright (c) 2026 Bloom contributors\n * SPDX-License-Identifier: GPL-3.0-or-later\n */\n\n.bloom-timestamp {\n    display: block;\n    margin-bottom: 0.25rem;\n    color: var(--bloom-fg-3);\n    font-size: 0.75rem;\n    font-variant-numeric: tabular-nums;\n    user-select: none;\n}\n\n.bloom-timestamp-user {\n    text-align: end;\n}\n\n/* Assistant time is the first line of the reply, above "Worked for". */\n.bloom-timestamp-assistant {\n    margin-bottom: 0.15rem;\n}\n';

  var MAX_STAMPS = 1500;
  var LIVE_WINDOW_MS = 5e3;
  var SAVE_DELAY_MS2 = 2e3;
  var SOURCE_ZONES = [
    { label: "UTC", value: "UTC" },
    { label: "美国东部", value: "America/New_York" },
    { label: "美国中部", value: "America/Chicago" },
    { label: "美国山地", value: "America/Denver" },
    { label: "美国西部", value: "America/Los_Angeles" },
    { label: "日本", value: "Asia/Tokyo" },
    { label: "台湾", value: "Asia/Taipei" }
  ];
  var settings11 = definePluginSettings({
    sourceTimeZone: {
      type: "select" /* SELECT */,
      description: "Zone the stored clock was written in. Leave UTC for ChatGPT create_time. Pick the same zone as the Shit GPT plugin only when that clock is a wall time in that zone; it is then shown in the system timezone.",
      options: SOURCE_ZONES,
      default: "UTC"
    },
    hideOwnMessages: { type: "boolean" /* BOOLEAN */, description: "Don't add times to your own messages.", default: false },
    stamps: { type: "custom" /* CUSTOM */, default: {} }
  });
  var known = /* @__PURE__ */ new Map();
  var liveIds = /* @__PURE__ */ new Set();
  var lastFallAt = 0;
  var saveTimer2;
  var unsubscribers7 = [];
  var displayDay = "";
  var displays = /* @__PURE__ */ new Map();
  function learn(id, time2) {
    if (known.get(id) === time2) return;
    known.set(id, time2);
    clearTimeout(saveTimer2);
    saveTimer2 = setTimeout(save3, SAVE_DELAY_MS2);
  }
  function save3() {
    const merged = { ...settings11.store.stamps, ...Object.fromEntries(known) };
    settings11.store.stamps = Object.fromEntries(Object.entries(merged).toSorted((a3, b3) => b3[1] - a3[1]).slice(0, MAX_STAMPS));
  }
  function timeFor(ids) {
    const times = conversationData3(currentConversationId3())?.times;
    for (let i3 = ids.length - 1; i3 >= 0; i3--) {
      const time2 = known.get(ids[i3]) ?? times?.get(ids[i3]) ?? settings11.store.stamps[ids[i3]];
      if (time2) return time2;
    }
    return null;
  }
  var isLive2 = () => generationState3().generating || Date.now() - lastFallAt < LIVE_WINDOW_MS;
  function systemZone() {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  }
  function sourceZone() {
    const zone = settings11.store.sourceTimeZone;
    if (!zone || zone === "UTC") return "UTC";
    try {
      Intl.DateTimeFormat(void 0, { timeZone: zone });
      return zone;
    } catch {
      return "UTC";
    }
  }
  function zoneParts(ms, timeZone) {
    const bag2 = {};
    for (const part of new Intl.DateTimeFormat("en-US", {
      timeZone,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    }).formatToParts(new Date(ms))) bag2[part.type] = part.value;
    return { y: +bag2.year, m: +bag2.month, d: +bag2.day, h: +bag2.hour % 24, mi: +bag2.minute, s: +bag2.second };
  }
  function pack(parts) {
    return Date.UTC(parts.y, parts.m - 1, parts.d, parts.h, parts.mi, parts.s);
  }
  function resolveWall(key, timeZone) {
    let instant = key;
    for (let i3 = 0; i3 < 4; i3++) {
      const delta = key - pack(zoneParts(instant, timeZone));
      if (delta === 0) return instant;
      instant += delta;
    }
    return instant;
  }
  function wallClockToInstant(ms, timeZone) {
    if (timeZone === "UTC") return ms;
    const frac = (ms % 1e3 + 1e3) % 1e3;
    const base = ms - frac;
    const date = new Date(base);
    const wantKey = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate(), date.getUTCHours(), date.getUTCMinutes(), date.getUTCSeconds());
    const instant = resolveWall(wantKey, timeZone);
    const hour = 60 * 60 * 1e3;
    let earliest = Number.POSITIVE_INFINITY;
    for (const shift of [-hour, 0, hour]) {
      const candidate = instant + shift;
      if (pack(zoneParts(candidate, timeZone)) === wantKey && candidate < earliest) earliest = candidate;
    }
    if (earliest !== Number.POSITIVE_INFINITY) return earliest + frac;
    return resolveWall(wantKey + hour, timeZone) + frac;
  }
  function displayInstant(ms, absolute) {
    const zone = sourceZone();
    if (absolute || zone === "UTC") return ms;
    return wallClockToInstant(ms, zone);
  }
  function dayKey(ms, timeZone) {
    return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(ms);
  }
  function formatInstant(instant) {
    const zone = systemZone();
    const now2 = Date.now();
    const clock = { hour: "2-digit", minute: "2-digit", timeZone: zone };
    if (dayKey(instant, zone) === dayKey(now2, zone)) return new Intl.DateTimeFormat(void 0, clock).format(instant);
    const yearOf = (ms) => new Intl.DateTimeFormat("en-CA", { timeZone: zone, year: "numeric" }).format(ms);
    const year = yearOf(instant) === yearOf(now2) ? {} : { year: "numeric" };
    return new Intl.DateTimeFormat(void 0, { ...year, month: "short", day: "numeric", ...clock }).format(instant);
  }
  function titleFor(stored, instant) {
    const system = new Date(instant).toLocaleString(void 0, { timeZone: systemZone() });
    const zone = sourceZone();
    if (zone === "UTC" || instant === stored) return system;
    const wall = new Intl.DateTimeFormat(void 0, {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "UTC"
    }).format(stored);
    const label = SOURCE_ZONES.find((item) => item.value === zone)?.label ?? zone;
    return `${label} ${wall} → ${system}`;
  }
  function unitRole(unit) {
    const authored = unit.querySelector(Sel3.authorRole);
    const value = searchUnitRole3(unit) ?? unit.getAttribute("data-conversation-role") ?? unit.getAttribute("data-message-author-role") ?? unit.closest(Sel3.turn)?.getAttribute("data-turn") ?? authored?.getAttribute("data-conversation-role") ?? authored?.getAttribute("data-message-author-role");
    if (isRole3(value)) return value;
    const id = unitMessageIds3(unit).at(-1);
    return conversationData3(currentConversationId3())?.chain.find((message) => message.id === id)?.role ?? null;
  }
  var ACTIVITY = Sel3.activityHeader;
  function boundedParent(node) {
    const parent = node.parentElement;
    if (!parent) return null;
    const turn = node.closest(Sel3.turn);
    if (turn && parent !== turn && !turn.contains(parent)) return null;
    return parent;
  }
  function isWriterTail(unit, role, liveTurn, liveAssistants) {
    if (role !== "assistant" || !liveTurn?.contains(unit) || liveAssistants.at(-1) !== unit) return false;
    if (unit.matches(Sel3.turnBusy) || !!unit.querySelector(Sel3.turnBusy)) return true;
    const body = unit.querySelector(`${Sel3.assistantMarkdown}, ${Sel3.markdown}`);
    return !body || !normalizeText(body.textContent ?? "");
  }
  function activityHeader(unit) {
    let node = unit;
    for (let depth = 0; depth < 8 && node; depth++) {
      const parent = boundedParent(node);
      if (!parent) return null;
      const siblings = [...parent.children];
      const index = siblings.indexOf(node);
      for (let i3 = index - 1; i3 >= 0; i3--) {
        const sibling = siblings[i3];
        const header = sibling.matches(ACTIVITY) ? sibling : sibling.querySelector(ACTIVITY);
        if (header) return header;
        if (sibling.matches(Sel3.searchUnit) || sibling.querySelector(Sel3.searchUnit)) return null;
      }
      if (parent === node.closest(Sel3.turn)) return null;
      node = parent;
    }
    return null;
  }
  function replyTop(header) {
    let node = header.parentElement;
    for (let depth = 0; depth < 4 && node; depth++) {
      if (node.classList.contains("flex-col")) return node;
      node = node.parentElement;
    }
    return header.parentElement ?? header;
  }
  function anchorFor(unit, role) {
    if (role === "assistant") {
      const header = activityHeader(unit);
      if (header) {
        const top = replyTop(header);
        const shared = [...top.querySelectorAll(Sel3.searchUnit)].some((other) => other !== unit && !unit.contains(other) && !other.contains(unit));
        if (!shared) return top;
      }
    }
    return unit;
  }
  function directStamp(unit) {
    return unit.querySelector(':scope > time[data-bloom="timestamp"]');
  }
  function displayFor(time2, absolute) {
    const key = `${time2}:${absolute}`;
    const cached = displays.get(key);
    if (cached) return cached;
    const instant = displayInstant(time2, absolute);
    const display = { instant, text: formatInstant(instant) };
    displays.set(key, display);
    return display;
  }
  function stamp({ unit, role, target: target2 }, owner, writer) {
    const ids = unitMessageIds3(unit);
    if (!ids.length || !isHydrated3(unit) || unit.querySelector("time:not([data-bloom])")) return;
    if (!owner) {
      directStamp(unit)?.remove();
      return;
    }
    const known2 = timeFor(ids);
    if (writer && !known2) return;
    let time2 = known2;
    let absolute = false;
    if (!time2 && isLive2()) {
      time2 = Date.now();
      const id = ids.at(-1);
      liveIds.add(id);
      learn(id, time2);
      absolute = true;
    } else if (time2 && liveIds.has(ids.at(-1))) absolute = true;
    const existing = target2.querySelector(':scope > time[data-bloom="timestamp"]') ?? directStamp(unit);
    if (!time2 || settings11.store.hideOwnMessages && role === "user") {
      existing?.remove();
      return;
    }
    const { instant, text } = displayFor(time2, absolute);
    if (existing?.textContent === text && existing.parentElement === target2 && existing === target2.firstElementChild) return;
    const node = h4("time", {
      class: `bloom-timestamp bloom-timestamp-${role ?? "assistant"}`,
      text,
      title: titleFor(time2, instant),
      attrs: { "data-bloom": "timestamp", "datetime": new Date(instant).toISOString() }
    });
    if (existing) existing.replaceWith(node);
    if (node.parentElement !== target2) target2.prepend(node);
    else if (node !== target2.firstElementChild) target2.prepend(node);
  }
  var render6 = frameScheduler(() => {
    const day = dayKey(Date.now(), systemZone());
    if (day !== displayDay) {
      displays.clear();
      displayDay = day;
    }
    const liveTurn = generationState3().generating ? [...document.querySelectorAll(Sel3.turn)].at(-1) : void 0;
    const plans = outerMessageUnits3().map((unit) => {
      const role = unitRole(unit);
      return { unit, role, target: anchorFor(unit, role) };
    });
    const owners = new Map(plans.map((plan) => [plan.target, plan.unit]));
    const liveAssistants = liveTurn ? plans.filter((plan) => plan.role === "assistant" && liveTurn.contains(plan.unit)).map((plan) => plan.unit) : [];
    for (const plan of plans) stamp(plan, owners.get(plan.target) === plan.unit, isWriterTail(plan.unit, plan.role, liveTurn, liveAssistants));
  });
  var messageTimestamps_default = definePlugin({
    name: "MessageTimestamps",
    description: "Show when each message was sent.",
    authors: ["Bloom contributors"],
    tags: ["chat"],
    icon: "clock",
    enabledByDefault: true,
    settings: settings11,
    styles: styles_css_default6,
    start() {
      unsubscribers7 = [
        watchBody((mutations) => hostMutations(mutations) && render6()),
        network3.on("conversation", render6),
        network3.on("message-time", ({ messageId, time: time2 }) => {
          liveIds.delete(messageId);
          learn(messageId, time2);
          render6();
        }),
        generation3.on("fall", () => {
          lastFallAt = Date.now();
          render6();
        })
      ];
    },
    stop() {
      for (const unsubscribe of unsubscribers7) unsubscribe();
      if (saveTimer2) {
        clearTimeout(saveTimer2);
        save3();
      }
      for (const node of document.querySelectorAll('time[data-bloom="timestamp"]')) node.remove();
    },
    onSettingsChange(key) {
      if (key === "stamps") return;
      displays.clear();
      for (const node of document.querySelectorAll('time[data-bloom="timestamp"]')) node.remove();
      render6();
    }
  });

  var BUTTONS = [
    'form button:is([aria-label^="Dictat" i], [aria-label*="dictation" i], [aria-label^="听写"], [aria-label*="听写"], [aria-label="语音输入"])',
    'button:is([data-testid*="dictat" i], [data-testid="composer-speech-to-text-button"])',
    '[data-chatgpt-composer] button:is([aria-label*="voice" i], [aria-label*="dictat" i], [aria-label*="mic" i], [aria-label*="语音"])',
    '[data-composer-input] button:is([aria-label*="voice" i], [aria-label*="dictat" i], [aria-label*="mic" i], [aria-label*="语音"])',
    '[data-codex-composer-root] button[aria-label^="Dictat" i], [data-composer-placement] button[aria-label^="Dictat" i], [class*="ComposerLayout"] button[aria-label^="Dictat" i]'
  ];
  var SETTINGS_ROWS = [
    '[class*="settings-row"]:has([role="switch"]:is([aria-label*="Dictation" i], [aria-label*="听写"]))',
    '[role="dialog"] :is([data-testid*="dictation" i], [data-testid*="speech-to-text" i], [aria-label*="Dictation" i], [aria-label*="听写"])'
  ];
  var settings12 = definePluginSettings({
    hideDictationSettings: { type: "boolean" /* BOOLEAN */, description: "Also hide dictation rows in ChatGPT settings.", default: true }
  });
  var noDictation_default = definePlugin({
    name: "NoDictation",
    description: "Hide the composer Dictation button. Voice mode stays.",
    authors: ["Bloom contributors"],
    tags: ["chat", "ui"],
    icon: "mic",
    startAt: "Init" /* Init */,
    settings: settings12,
    styles: () => hideRule([...BUTTONS, ...settings12.store.hideDictationSettings ? SETTINGS_ROWS : []])
  });

  var SUGGESTIONS = [
    "[data-home-suggestion-group]",
    "[data-home-ambient-suggestions]",
    "[data-merged-enterprise-suggestions]",
    '[class*="group/home-suggestions"]',
    '[class*="group/home-suggestion-list-item"]',
    "[data-home-below-composer] :is([data-home-suggestion-id], [data-suggestion-index], [data-suggestion])",
    '[data-home-below-composer] div:has(> [class*="group/home-suggestion-list-item"])',
    '[data-home-below-composer] div:has(> :is([data-home-suggestion-group], [class*="group/home-suggestions"]):only-child)',
    '[data-home-below-composer] div:has(> div:only-child > :is([data-home-suggestion-group], [class*="group/home-suggestions"]):only-child)',
    '[data-testid="composer-suggestion-pills"]',
    '[data-testid="starter-prompts"]',
    '[data-testid="prompt-suggestions"]'
  ];
  var noHomeSuggestions_default = definePlugin({
    name: "NoHomeSuggestions",
    description: "Hide the prompt suggestions below the home composer.",
    authors: ["Bloom contributors"],
    tags: ["ui", "chat"],
    icon: "spark",
    enabledByDefault: true,
    startAt: "Init" /* Init */,
    styles: () => hideRule(SUGGESTIONS)
  });

  var MARK3 = "data-bloom-share";
  var PROJECT_PAGE = /^\/g\/g-p-/;
  var SHARE_LABEL = /^(?:share|分享)$/i;
  var CHAT = [
    '[data-testid="share-chat-button"]',
    '[data-testid="share-button"]',
    '[data-testid="conversation-share-button"]',
    'button:is([aria-label="Share" i], [aria-label="Share chat" i], [aria-label="Share conversation" i], [aria-label="Share prompt" i], [aria-label="分享"], [aria-label="分享对话"])'
  ];
  var PROJECT = [
    '[data-testid="share-project-button"]',
    '[data-testid="project-share-button"]',
    'button:is([aria-label="Share project" i], [aria-label="分享项目"])',
    `[${MARK3}="project"]`
  ];
  var settings13 = definePluginSettings({
    hideShareChat: { type: "boolean" /* BOOLEAN */, description: "Hide Share on conversations.", default: true },
    hideShareProject: { type: "boolean" /* BOOLEAN */, description: "Hide Share inside projects.", default: true }
  });
  var unwatch5;
  var active2 = false;
  function markProjectShare(mutations) {
    if (!hostMutations(mutations)) return;
    const onProject = PROJECT_PAGE.test(location.pathname) && !currentConversationId3();
    for (const button2 of document.querySelectorAll(`button[aria-haspopup="dialog"], [${MARK3}]`)) {
      if (!onProject || !SHARE_LABEL.test(normalizeText(button2.textContent ?? ""))) button2.removeAttribute(MARK3);
      else if (!button2.hasAttribute(MARK3)) button2.setAttribute(MARK3, "project");
    }
  }
  var noShareLink_default = definePlugin({
    name: "NoShareLink",
    description: "Hide Share on conversations and inside projects.",
    authors: ["Bloom contributors"],
    tags: ["ui", "privacy"],
    icon: "share",
    startAt: "Init" /* Init */,
    settings: settings13,
    styles: () => hideRule([...settings13.store.hideShareChat ? CHAT : [], ...settings13.store.hideShareProject ? PROJECT : []]),
    start() {
      active2 = true;
      void whenBody2().then(() => {
        if (active2 && !unwatch5) unwatch5 = watchBody(markProjectShare);
      });
    },
    stop() {
      active2 = false;
      unwatch5?.();
      unwatch5 = void 0;
      for (const el of document.querySelectorAll(`[${MARK3}]`)) el.removeAttribute(MARK3);
    }
  });

  var NAME = '[data-bloom-profile-name], [data-testid="accounts-profile-button"] .min-w-0 > .truncate:first-child';
  var EMAIL4 = '[data-bloom-profile-email], [data-bloom-profile] a[href^="mailto:"]';
  var PLAN2 = "[data-bloom-profile-plan]";
  var KEEP_SLOT = "visibility:hidden!important;user-select:none!important";
  var settings14 = definePluginSettings({
    hideUsername: { type: "boolean" /* BOOLEAN */, description: "Hide the display name next to the sidebar avatar.", default: true },
    hideEmail: { type: "boolean" /* BOOLEAN */, description: "Hide an email address on the account chip.", default: true },
    enlargePlan: { type: "boolean" /* BOOLEAN */, description: "When the name is hidden, show the plan label at 14px.", default: true },
    alignPlanWithAvatar: { type: "boolean" /* BOOLEAN */, description: "When the name is hidden, drop its line so the plan sits level with the avatar.", default: false }
  });
  function css3() {
    const { hideUsername, hideEmail, enlargePlan, alignPlanWithAvatar } = settings14.store;
    const rules = [];
    if (hideUsername) rules.push(alignPlanWithAvatar ? `:is(${NAME}){display:none!important}` : `:is(${NAME}){${KEEP_SLOT}}`);
    if (hideEmail) rules.push(`:is(${EMAIL4}){${KEEP_SLOT}}`);
    if (hideUsername && enlargePlan) rules.push(`${PLAN2}{font-size:14px!important;line-height:1.25!important}`);
    return rules.join("\n");
  }
  var release2;
  var noSidebarIdentity_default = definePlugin({
    name: "NoSidebarIdentity",
    description: "Hide the sidebar display name. The avatar stays clickable.",
    authors: ["Bloom contributors"],
    tags: ["ui", "privacy"],
    icon: "user",
    enabledByDefault: true,
    startAt: "Init" /* Init */,
    settings: settings14,
    styles: css3,
    start() {
      release2 = useIdentityMarks3();
    },
    stop() {
      release2?.();
    }
  });

  var MARK4 = "data-bloom-new-chat";
  var NEW_CHAT = /^(?:new chat|新聊天)$/i;
  var EXCLUDE = `[data-bloom], [data-app-action-sidebar-project-row], ${Sel3.rail}, ${Sel3.oldRail}`;
  var SCOPE = `${Sel3.oldSidebar}, #app-shell-sidebar, [data-sidebar-navigation-root], nav`;
  var TARGETS = `button, a, [role="button"], [${MARK4}]`;
  var settings15 = definePluginSettings({
    hideSidebarNewChat: { type: "boolean" /* BOOLEAN */, description: "Hide the full-width New chat button under the sidebar header.", default: true }
  });
  var unwatch6;
  var active3 = false;
  function isCapsule(el) {
    if (el.closest(EXCLUDE) || !el.closest(SCOPE)) return false;
    if (el instanceof HTMLAnchorElement) {
      try {
        const url = new URL(el.href, location.origin);
        if (url.origin !== location.origin || url.pathname !== "/") return false;
      } catch {
        return false;
      }
    }
    return NEW_CHAT.test(normalizeText(el.textContent ?? ""));
  }
  function markCapsules(mutations) {
    if (!hostMutations(mutations)) return;
    for (const el of document.querySelectorAll(TARGETS)) {
      if (!isCapsule(el)) el.removeAttribute(MARK4);
      else if (!el.hasAttribute(MARK4)) el.setAttribute(MARK4, "");
    }
  }
  var noSidebarNewChat_default = definePlugin({
    name: "NoSidebarNewChat",
    description: "Hide the full-width New chat button under the sidebar header. The Recents plus and the rail stay.",
    authors: ["Bloom contributors"],
    tags: ["ui"],
    icon: "edit",
    enabledByDefault: true,
    startAt: "Init" /* Init */,
    settings: settings15,
    styles: () => hideRule(settings15.store.hideSidebarNewChat ? [`[${MARK4}]`, `div:has(> [${MARK4}]:only-child)`, `div:has(> div:only-child > [${MARK4}]:only-child)`] : []),
    start() {
      active3 = true;
      void whenBody2().then(() => {
        if (active3 && !unwatch6) unwatch6 = watchBody(markCapsules);
      });
    },
    stop() {
      active3 = false;
      unwatch6?.();
      unwatch6 = void 0;
      for (const el of document.querySelectorAll(`[${MARK4}]`)) el.removeAttribute(MARK4);
    }
  });

  var DROPDOWN = "model-switcher-dropdown-button";
  var EFFORT = "data-selected-reasoning-effort";
  var sweep = "ArrowLeft";
  var slugOf = (testId) => testId.startsWith("model-switcher-") && testId !== DROPDOWN ? testId.slice("model-switcher-".length) : "";
  var sameModel = (left, right) => left.id === right.id || !!left.label && left.label === right.label;
  function modelTrigger() {
    const form = composerForm2();
    return (form && visible(Sel2.modelTrigger, form)) ?? visible(Sel2.modelTrigger);
  }
  function readModel() {
    const trigger = modelTrigger();
    if (!trigger) return null;
    const open3 = trigger.getAttribute("aria-expanded") === "true";
    const effort = trigger.getAttribute(EFFORT);
    const label = effort && open3 ? "" : normalizeText(trigger.innerText);
    const id = effort || slugOf(trigger.getAttribute("data-testid") ?? "") || label;
    if (!id) return null;
    return { id, label: label || id };
  }
  function matchingItem(model) {
    return [...document.querySelectorAll(Sel2.modelItem)].find((el) => {
      const slug = slugOf(el.getAttribute("data-testid") ?? "");
      const label = normalizeText(el.textContent ?? "");
      return slug === model.id || label === model.label || label === model.id;
    }) ?? null;
  }
  function stepEffort(slider2) {
    const thumb2 = slider2.querySelector("[role=slider]");
    const now2 = Number(thumb2?.getAttribute("aria-valuenow"));
    const max = Number(thumb2?.getAttribute("aria-valuemax"));
    if (now2 <= 0) sweep = "ArrowRight";
    else if (now2 >= max) sweep = "ArrowLeft";
    slider2.focus();
    slider2.dispatchEvent(new KeyboardEvent("keydown", { key: sweep, code: sweep, bubbles: true, cancelable: true }));
  }
  function applyModel(model) {
    const current5 = readModel();
    const trigger = modelTrigger();
    if (current5 && sameModel(current5, model)) {
      if (trigger?.hasAttribute(EFFORT) && trigger.getAttribute("aria-expanded") === "true") document.querySelector("[role=menu]")?.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
      return true;
    }
    if (trigger?.hasAttribute(EFFORT)) {
      const slider2 = document.querySelector(Sel2.effortSlider);
      if (slider2) stepEffort(slider2);
      else trigger.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, cancelable: true, button: 0, pointerType: "mouse", isPrimary: true }));
      return false;
    }
    const item = matchingItem(model);
    if (item) {
      item.click();
      const next = readModel();
      return !!next && sameModel(next, model);
    }
    if (trigger?.getAttribute("aria-expanded") !== "true") trigger?.click();
    return false;
  }

  var styles_css_default7 = "/*\n * Bloom++, a modification for chatgpt.com\n * Copyright (c) 2026 Bloom contributors\n * SPDX-License-Identifier: GPL-3.0-or-later\n */\n\n.bloom-queue-tray {\n    position: fixed;\n    z-index: var(--bloom-z-tray);\n    display: flex;\n    flex-direction: column;\n    max-height: 40vh;\n    padding: 0.375rem;\n    border: 1px solid var(--bloom-border);\n    border-radius: 1.25rem;\n    background: var(--bloom-surface);\n    box-shadow: var(--bloom-shadow);\n    contain: content;\n}\n\n.bloom-queue-header {\n    display: flex;\n    align-items: center;\n    gap: 0.5rem;\n    padding-inline: 0.5rem;\n}\n\n.bloom-queue-toggle {\n    display: inline-flex;\n    align-items: center;\n    gap: 0.25rem;\n    min-height: 1.75rem;\n    color: var(--bloom-fg-2);\n    font-size: 0.8125rem;\n    font-weight: 500;\n}\n\n.bloom-queue-toggle .bloom-icon {\n    transition: transform 0.15s ease;\n}\n\n.bloom-queue-collapsed .bloom-queue-toggle .bloom-icon {\n    transform: rotate(-90deg);\n}\n\n.bloom-queue-tip {\n    margin-inline-start: auto;\n    color: var(--bloom-fg-3);\n    font-size: 0.75rem;\n}\n\n.bloom-queue-list {\n    display: flex;\n    flex-direction: column;\n    gap: 0.125rem;\n    overflow-y: auto;\n    list-style: none;\n}\n\n.bloom-queue-collapsed .bloom-queue-list {\n    display: none;\n}\n\n.bloom-queue-row {\n    display: flex;\n    align-items: center;\n    gap: 0.5rem;\n    padding: 0.375rem 0.375rem 0.375rem 0.75rem;\n    border-radius: 0.875rem;\n    cursor: grab;\n    user-select: none;\n}\n\n.bloom-queue-row:hover {\n    background: var(--bloom-hover);\n}\n\n.bloom-queue-dragging {\n    position: relative;\n    z-index: 1;\n    background: var(--bloom-surface-2);\n    box-shadow: var(--bloom-shadow);\n    cursor: grabbing;\n}\n\n.bloom-queue-text {\n    display: -webkit-box;\n    flex: 1;\n    min-width: 0;\n    overflow: hidden;\n    white-space: pre-wrap;\n    -webkit-box-orient: vertical;\n    -webkit-line-clamp: 2;\n    overflow-wrap: anywhere;\n}\n\n.bloom-queue-editor {\n    flex: 1;\n    min-height: 3.5rem;\n    resize: vertical;\n}\n\n.bloom-queue-model {\n    flex: none;\n    max-width: 8rem;\n    padding: 0.125rem 0.5rem;\n    overflow: hidden;\n    border-radius: 999px;\n    background: var(--bloom-hover);\n    color: var(--bloom-fg-2);\n    font-size: 0.75rem;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n}\n\n.bloom-queue-actions {\n    display: flex;\n    flex: none;\n}\n";

  var cl10 = classNameFactory("bloom-queue-");
  var DRAG_THRESHOLD_PX = 6;
  var TRAY_GAP_PX = 8;
  var tray = null;
  var signature2 = "";
  var collapsed = false;
  var busy = false;
  function tipButton(name, label, onClick5) {
    const el = iconButton(name, label, (event) => {
      event.stopPropagation();
      onClick5();
    });
    el.removeAttribute(TIP);
    el.addEventListener("mouseenter", () => setTip(label));
    el.addEventListener("mouseleave", () => setTip(""));
    return el;
  }
  function setTip(text) {
    const tip = tray?.querySelector(`.${cl10("tip")}`);
    if (tip) tip.textContent = text;
  }
  function startEdit(row3, index, text, actions2) {
    busy = true;
    const area = h4("textarea", { class: `bloom-input ${cl10("editor")}`, attrs: { "aria-label": "Edit queued message" } });
    area.value = text;
    const controller9 = new AbortController();
    const finish = (save5) => {
      controller9.abort();
      busy = false;
      signature2 = "";
      if (save5) actions2.edit(index, area.value);
      else area.replaceWith(h4("div", { class: cl10("text"), text }));
    };
    addEventListener("keydown", (event) => {
      if (event.target !== area || event.isComposing) return;
      if (event.key === "Enter" && !event.shiftKey) finish(true);
      else if (event.key === "Escape") finish(false);
      else return;
      event.preventDefault();
      event.stopImmediatePropagation();
    }, { capture: true, signal: controller9.signal });
    area.addEventListener("keydown", (event) => event.stopPropagation(), { signal: controller9.signal });
    area.addEventListener("blur", () => finish(true), { signal: controller9.signal });
    row3.querySelector(`.${cl10("text")}`)?.replaceWith(area);
    area.focus();
    area.setSelectionRange(area.value.length, area.value.length);
  }
  function enableDrag(row3, index, actions2) {
    row3.addEventListener("pointerdown", (down) => {
      if (down.button !== 0 || down.target.closest("button, textarea")) return;
      const list2 = row3.parentElement;
      if (!list2) return;
      let dragging = false;
      const move = (event) => {
        if (!dragging && Math.abs(event.clientY - down.clientY) < DRAG_THRESHOLD_PX) return;
        if (!dragging) {
          dragging = busy = true;
          row3.classList.add(cl10("dragging"));
        }
        row3.style.transform = `translateY(${event.clientY - down.clientY}px)`;
      };
      const up = (event) => {
        removeEventListener("pointermove", move);
        if (!dragging) return;
        busy = false;
        signature2 = "";
        const rows = [...list2.children].filter((child) => child !== row3);
        const target2 = rows.filter((child) => child.getBoundingClientRect().top + child.getBoundingClientRect().height / 2 < event.clientY).length;
        actions2.move(index, target2);
      };
      addEventListener("pointermove", move);
      addEventListener("pointerup", up, { once: true });
    });
  }
  function row2(item, index, actions2, showModel) {
    const el = h4(
      "li",
      { class: cl10("row") },
      h4("div", { class: cl10("text"), text: item.text }),
      showModel && item.label ? h4("span", { class: cl10("model"), title: item.label, text: item.label }) : null,
      h4(
        "div",
        { class: cl10("actions") },
        tipButton("trash", "Remove from queue", () => actions2.remove(index)),
        tipButton("edit", "Edit", () => startEdit(el, index, item.text, actions2)),
        tipButton("send", "Send now", () => actions2.sendNow(index))
      )
    );
    enableDrag(el, index, actions2);
    return el;
  }
  function position(form) {
    if (!tray) return;
    const box = form.getBoundingClientRect();
    tray.style.left = `${box.left}px`;
    tray.style.width = `${box.width}px`;
    tray.style.bottom = `${innerHeight - box.top + TRAY_GAP_PX}px`;
  }
  function removeTray() {
    tray?.remove();
    tray = null;
    signature2 = "";
    busy = false;
  }
  function renderTray(items2, actions2, showModel = true) {
    const form = composerForm3();
    if (!items2.length || !isVisible(form)) {
      removeTray();
      return;
    }
    if (!tray) {
      tray = h4(
        "div",
        { class: `bloom-root ${cl10("tray")}`, attrs: { "data-bloom": "queue" } },
        h4(
          "div",
          { class: cl10("header") },
          h4("button", {
            class: cl10("toggle"),
            attrs: { "type": "button", "aria-expanded": String(!collapsed) },
            on: {
              click: (event) => {
                collapsed = !collapsed;
                tray?.classList.toggle(cl10("collapsed"), collapsed);
                event.currentTarget.setAttribute("aria-expanded", String(!collapsed));
              }
            }
          }, h4("span", { class: cl10("count") }), icon("chevron")),
          h4("span", { class: cl10("tip") })
        ),
        h4("ol", { class: cl10("list") })
      );
      tray.classList.toggle(cl10("collapsed"), collapsed);
      document.body.append(tray);
    }
    position(form);
    const next = JSON.stringify([showModel, ...items2.map((item) => [item.text, showModel ? item.label : ""])]);
    if (busy || next === signature2) return;
    signature2 = next;
    const count2 = tray.querySelector(`.${cl10("count")}`);
    if (count2) count2.textContent = pluralize(items2.length, "Queued message");
    tray.querySelector(`.${cl10("list")}`)?.replaceChildren(...items2.map((item, index) => row2(item, index, actions2, showModel)));
  }

  var logger19 = new Logger2("PromptQueue");
  var MAX_QUEUE = 8;
  var SEND_RETRY_MS2 = 150;
  var SEND_ATTEMPTS2 = 20;
  var NOTE_MS = 300;
  var STORAGE_KEY3 = "BloomPromptQueue";
  var CLAIM_KEY = "BloomPromptQueueClaim";
  var TAB_KEY = "BloomPromptQueueTab";
  var CLAIM_MS = 4e3;
  var settings16 = definePluginSettings({
    replacePending: { type: "boolean" /* BOOLEAN */, description: "Enter replaces the last queued message instead of adding another.", default: false },
    showQueueMode: { type: "boolean" /* BOOLEAN */, description: "Show the model that was selected when each message was queued.", default: true },
    stickyOnNavigate: { type: "boolean" /* BOOLEAN */, description: "Keep the selected model when switching chats.", default: true },
    persistAcrossRefresh: { type: "boolean" /* BOOLEAN */, description: "Restore unsent queued messages in this browser after a refresh. Other tabs show the same queue; only one of them sends it.", default: true }
  });
  var queues = /* @__PURE__ */ new Map();
  var armed = false;
  var urgent = null;
  var controller5;
  var unsubscribers8 = [];
  var pinned = null;
  var applying = false;
  var stickTimer;
  var DRAFT = "draft";
  var queueKey = () => currentConversationId3() ?? DRAFT;
  var queue = () => queues.get(queueKey()) ?? [];
  var itemModel = (item) => ({ id: item.model || item.label, label: item.label || item.model });
  function parseItem(raw2) {
    if (typeof raw2 === "string") return raw2.trim() ? { text: raw2, model: "", label: "" } : null;
    if (!isRecord(raw2) || typeof raw2.text !== "string" || !raw2.text.trim()) return null;
    return {
      text: raw2.text,
      model: typeof raw2.model === "string" ? raw2.model : "",
      label: typeof raw2.label === "string" ? raw2.label : ""
    };
  }
  function tabId() {
    const existing = sessionStorage.getItem(TAB_KEY);
    if (existing) return existing;
    const next = globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;
    sessionStorage.setItem(TAB_KEY, next);
    return next;
  }
  function readClaim() {
    const saved = parseJson(localStorage.getItem(CLAIM_KEY) ?? "");
    if (!isRecord(saved) || typeof saved.tab !== "string" || typeof saved.at !== "number" || typeof saved.key !== "string") return null;
    return { tab: saved.tab, at: saved.at, key: saved.key };
  }
  function takeClaim() {
    const claim2 = { tab: tabId(), at: Date.now(), key: queueKey() };
    try {
      localStorage.setItem(CLAIM_KEY, JSON.stringify(claim2));
    } catch (e3) {
      logger19.warn("Could not claim the queue", e3);
    }
  }
  function touchClaim() {
    const claim2 = readClaim();
    if (claim2?.tab !== tabId()) return;
    try {
      localStorage.setItem(CLAIM_KEY, JSON.stringify({ ...claim2, at: Date.now() }));
    } catch (e3) {
      logger19.warn("Could not refresh the queue claim", e3);
    }
  }
  function maySend() {
    const claim2 = readClaim();
    if (!claim2 || claim2.tab === tabId() || claim2.key !== queueKey()) return true;
    if (Date.now() - claim2.at <= CLAIM_MS) return false;
    takeClaim();
    return true;
  }
  function storedMap() {
    return Object.fromEntries([...queues].filter(([id]) => id !== DRAFT));
  }
  function rememberMap(raw2) {
    const saved = typeof raw2 === "string" ? parseJson(raw2) : raw2;
    if (!isRecord(saved)) return false;
    let found = false;
    for (const [id, items2] of Object.entries(saved)) {
      if (!Array.isArray(items2)) continue;
      const parsed = items2.map(parseItem).filter((item) => item != null);
      if (!parsed.length) continue;
      queues.set(id, parsed);
      found = true;
    }
    return found;
  }
  function restoreQueues() {
    if (!settings16.store.persistAcrossRefresh) {
      sessionStorage.removeItem(STORAGE_KEY3);
      removeStored(STORAGE_KEY3);
      return;
    }
    if (rememberMap(sessionStorage.getItem(STORAGE_KEY3))) return;
    if (rememberMap(readStored(STORAGE_KEY3))) saveQueues();
  }
  function saveQueues() {
    try {
      if (!settings16.store.persistAcrossRefresh) {
        sessionStorage.removeItem(STORAGE_KEY3);
        removeStored(STORAGE_KEY3);
        return;
      }
      const data = storedMap();
      sessionStorage.setItem(STORAGE_KEY3, JSON.stringify(data));
      writeStored(STORAGE_KEY3, data);
    } catch (e3) {
      logger19.warn("Could not save the queue", e3);
    }
  }
  function onStored(event) {
    if (event.key !== STORAGE_KEY3 || !settings16.store.persistAcrossRefresh || event.newValue == null) return;
    queues.clear();
    rememberMap(event.newValue);
    try {
      sessionStorage.setItem(STORAGE_KEY3, event.newValue);
    } catch (e3) {
      logger19.warn("Could not mirror the queue", e3);
    }
    renderTray(queue(), actions, settings16.store.showQueueMode);
  }
  function setQueue(items2) {
    if (items2.length) queues.set(queueKey(), items2);
    else queues.delete(queueKey());
    takeClaim();
    saveQueues();
    renderTray(queue(), actions, settings16.store.showQueueMode);
  }
  function modelReady(item) {
    if (!item.model && !item.label) return true;
    const current5 = readModel();
    if (!current5) return true;
    return sameModel(current5, itemModel(item));
  }
  function submit2(text, attempt = 0) {
    if (attempt >= SEND_ATTEMPTS2 || generationState3().generating || readDraft3() !== text) return;
    submitComposer3();
    setTimeout(() => submit2(text, attempt + 1), SEND_RETRY_MS2);
  }
  function restorePicker(previous2, item) {
    const target2 = previous2 ?? pinned;
    if (!target2 || !item.model && !item.label || sameModel(target2, itemModel(item))) {
      applying = false;
      return;
    }
    if (settings16.store.stickyOnNavigate) pinned = target2;
    clearTimeout(stickTimer);
    stickTimer = setTimeout(() => settle3(target2), SEND_RETRY_MS2);
  }
  function send2(item, attempt = 0, previous2 = readModel()) {
    if (generationState3().generating || readDraft3()) {
      if (attempt < SEND_ATTEMPTS2) setTimeout(() => send2(item, attempt + 1, previous2), SEND_RETRY_MS2);
      return;
    }
    if (!modelReady(item)) {
      if (attempt < SEND_ATTEMPTS2) {
        applying = true;
        applyModel(itemModel(item));
        setTimeout(() => send2(item, attempt + 1, previous2), SEND_RETRY_MS2);
        return;
      }
    }
    writeDraft3(item.text);
    nextFrame(() => submit2(item.text));
    restorePicker(previous2, item);
  }
  function dispatchNext() {
    if (urgent != null) {
      const item = urgent;
      urgent = null;
      send2(item);
      return;
    }
    if (!armed || generationState3().generating || readDraft3()) return;
    if (!maySend()) {
      armed = false;
      return;
    }
    const [head, ...rest] = queue();
    if (head == null) return;
    armed = false;
    setQueue(rest);
    send2(head);
  }
  function sendNow(index) {
    const items2 = queue();
    const item = items2[index];
    if (item == null) return;
    setQueue(items2.filter((_3, i3) => i3 !== index));
    if (!generationState3().generating) {
      send2(item);
      return;
    }
    urgent = item;
    stopButton3()?.click();
  }
  var actions = {
    remove: (index) => setQueue(queue().filter((_3, i3) => i3 !== index)),
    edit: (index, text) => setQueue(text.trim() ? queue().map((item, i3) => i3 === index ? { ...item, text } : item) : queue().filter((_3, i3) => i3 !== index)),
    sendNow,
    move(from, to) {
      const items2 = [...queue()];
      const [moved] = items2.splice(from, 1);
      if (!moved) return;
      items2.splice(to, 0, moved);
      setQueue(items2);
    }
  };
  function enqueue(text) {
    const current5 = readModel();
    const item = { text, model: current5?.id ?? "", label: current5?.label ?? "" };
    const items2 = queue();
    if (settings16.store.replacePending && items2.length) {
      setQueue([...items2.slice(0, -1), item]);
      return true;
    }
    if (items2.length >= MAX_QUEUE) return false;
    setQueue([...items2, item]);
    return true;
  }
  function onKeydown3(event) {
    if (event.key !== "Enter" || event.shiftKey || event.isComposing || !isComposerInput3(event.target)) return;
    if (!generationState3().generating) return;
    const draft = readDraft3(event.target);
    event.preventDefault();
    event.stopImmediatePropagation();
    if (event.altKey) {
      if (!draft) return;
      const current5 = readModel();
      writeDraft3("");
      urgent = { text: draft, model: current5?.id ?? "", label: current5?.label ?? "" };
      stopButton3()?.click();
      return;
    }
    if (!draft) {
      if (queue().length) sendNow(0);
      return;
    }
    if (enqueue(draft)) writeDraft3("");
  }
  function noteModel() {
    if (applying || !settings16.store.stickyOnNavigate) return;
    const model = readModel();
    if (model) pinned = model;
  }
  function settle3(target2) {
    applying = true;
    let attempt = 0;
    const step3 = () => {
      if (applyModel(target2) || attempt >= SEND_ATTEMPTS2) {
        applying = false;
        return;
      }
      attempt++;
      stickTimer = setTimeout(step3, SEND_RETRY_MS2);
    };
    clearTimeout(stickTimer);
    step3();
  }
  function stick() {
    if (settings16.store.stickyOnNavigate && pinned) settle3(pinned);
  }
  function onModelInput(event) {
    const { target: target2 } = event;
    if (!(target2 instanceof Element) || applying) return;
    if (!target2.closest(`${Sel3.modelTrigger}, ${Sel3.modelItem}`)) return;
    setTimeout(noteModel, NOTE_MS);
  }
  var promptQueue_default = definePlugin({
    name: "PromptQueue",
    description: "Press Enter while ChatGPT is answering to queue your next message. Queued messages send one by one.",
    authors: ["Bloom contributors"],
    tags: ["chat"],
    icon: "queue",
    settings: settings16,
    styles: styles_css_default7,
    start() {
      controller5 = new AbortController();
      restoreQueues();
      pinned = readModel();
      document.addEventListener("keydown", onKeydown3, { capture: true, signal: controller5.signal });
      document.addEventListener("pointerup", onModelInput, { signal: controller5.signal });
      document.addEventListener("keyup", onModelInput, { signal: controller5.signal });
      unsubscribers8 = [
        generation3.on("fall", ({ outcome: outcome3 }) => {
          armed = outcome3 === "done";
          if (outcome3 === "left") urgent = null;
          dispatchNext();
        }),
        generation3.on("context", ({ prevId, id, migrated }) => {
          const draft = queues.get(DRAFT);
          queues.delete(DRAFT);
          if (migrated && !prevId && id && draft) queues.set(id, draft);
          if (!migrated) {
            armed = false;
            stick();
          }
          saveQueues();
          renderTray(queue(), actions, settings16.store.showQueueMode);
        }),
        generation3.on("tick", () => {
          touchClaim();
          dispatchNext();
          renderTray(queue(), actions, settings16.store.showQueueMode);
        })
      ];
      addEventListener("storage", onStored, { signal: controller5.signal });
      renderTray(queue(), actions, settings16.store.showQueueMode);
    },
    stop() {
      controller5?.abort();
      clearTimeout(stickTimer);
      for (const unsubscribe of unsubscribers8) unsubscribe();
      removeTray();
      queues.clear();
      urgent = null;
      pinned = null;
      applying = false;
    },
    onSettingsChange(key) {
      if (key === "persistAcrossRefresh") saveQueues();
      if (key === "stickyOnNavigate" && settings16.store.stickyOnNavigate) pinned = readModel();
      renderTray(queue(), actions, settings16.store.showQueueMode);
    }
  });

  var styles_css_default8 = '/*\n * Bloom++, a modification for chatgpt.com\n * Copyright (c) 2026 Bloom contributors\n * SPDX-License-Identifier: GPL-3.0-or-later\n */\n\n.bloom-root.bloom-recent-backdrop,\n.bloom-root[popover].bloom-recent-backdrop {\n    position: fixed;\n    inset: 0;\n    z-index: var(--bloom-z-overlay);\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    padding: 1rem;\n    contain: content;\n}\n\n.bloom-recent-panel {\n    --bloom-recent-card: clamp(8.5rem, calc((100vw - 4.25rem) / 5), 12.75rem);\n\n    max-width: 100%;\n    padding: 0.75rem;\n    overflow: auto hidden;\n    border: 1px solid var(--bloom-border);\n    border-radius: 1rem;\n    background: var(--bloom-surface);\n    box-shadow: var(--bloom-shadow);\n    scrollbar-width: none;\n    animation: bloom-fade-in 0.09s ease-out;\n}\n\n.bloom-recent-list {\n    display: grid;\n    grid-template-columns: repeat(var(--bloom-recent-count, 5), var(--bloom-recent-card));\n    gap: 0.5rem;\n    width: max-content;\n    padding: 0.125rem;\n}\n\n.bloom-recent-item {\n    display: flex;\n    flex-direction: column;\n    gap: 0.5rem;\n    width: var(--bloom-recent-card);\n    padding: 0.5rem;\n    border: 1px solid transparent;\n    border-radius: 0.25rem;\n    text-align: start;\n    cursor: pointer;\n    transition: border-color 0.14s ease;\n}\n\n.bloom-recent-item[aria-selected="true"] {\n    border-color: var(--bloom-fg-2);\n    box-shadow: 0 0 0 1px color-mix(in srgb, var(--bloom-fg-2) 55%, transparent);\n}\n\n.bloom-recent-thumb {\n    position: relative;\n    width: 100%;\n    overflow: hidden;\n    border: 1px solid var(--bloom-border-light);\n    border-radius: 0.1875rem;\n    background: var(--bloom-surface-2);\n    aspect-ratio: 16 / 9;\n}\n\n.bloom-recent-page {\n    position: absolute;\n    inset: 0;\n    display: flex;\n    flex-direction: column;\n    gap: 0.5rem;\n    padding: 0.5rem 0.75rem 0.75rem;\n    overflow: hidden;\n    background: var(--bloom-surface);\n    pointer-events: none;\n    user-select: none;\n}\n\n.bloom-recent-preview {\n    display: -webkit-box;\n    align-self: flex-start;\n    max-width: 94%;\n    overflow: hidden;\n    color: var(--bloom-fg-2);\n    font-size: 0.6875rem;\n    line-height: 1.35;\n    overflow-wrap: anywhere;\n    /* stylelint-disable-next-line property-no-vendor-prefix */\n    -webkit-box-orient: vertical;\n    -webkit-line-clamp: 4;\n    line-clamp: 4;\n}\n\n.bloom-recent-preview[data-role="user"] {\n    align-self: flex-end;\n    max-width: 78%;\n    padding: 0.375rem 0.5625rem;\n    border-radius: 0.875rem 0.875rem 0.25rem;\n    background: var(--bloom-surface-2);\n    color: var(--bloom-fg);\n    -webkit-line-clamp: 2;\n    line-clamp: 2;\n}\n\n.bloom-recent-fallback {\n    position: absolute;\n    inset: 0;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    color: var(--bloom-fg-3);\n}\n\n.bloom-recent-fallback svg {\n    width: 2.375rem;\n    height: 2.375rem;\n}\n\n.bloom-recent-meta {\n    display: grid;\n    gap: 0.25rem;\n    min-width: 0;\n    padding: 0 0.25rem;\n}\n\n.bloom-recent-title {\n    color: var(--bloom-fg);\n    font-size: 0.75rem;\n    font-weight: 500;\n    line-height: 1.16;\n}\n\n.bloom-recent-project {\n    display: flex;\n    align-items: center;\n    gap: 0.25rem;\n    min-width: 0;\n    color: var(--bloom-fg-2);\n    font-size: 0.6875rem;\n    font-weight: 500;\n    line-height: 1.18;\n}\n\n.bloom-recent-project svg {\n    flex: none;\n    width: 0.75rem;\n    height: 0.75rem;\n}\n\n.bloom-recent-empty {\n    min-width: min(22rem, calc(100vw - 3rem));\n    padding: 1rem 1.25rem;\n    color: var(--bloom-fg);\n    font-size: 0.8125rem;\n    font-weight: 500;\n    line-height: 1.4;\n}\n';

  var cl11 = classNameFactory("bloom-recent-");
  var HOME = "home";
  var MAX_VISITS = 50;
  var PREVIEW_CHARS = 140;
  var TRIGGER_CODES = /* @__PURE__ */ new Set(["Backquote"]);
  var TRIGGER_KEYS = /* @__PURE__ */ new Set(["`", "~", "·", "｀", "～"]);
  var settings17 = definePluginSettings({
    maxRecent: {
      type: "select" /* SELECT */,
      description: "How many chats the switcher lists.",
      options: ["3", "4", "5", "6", "7", "8", "9", "10", "11", "12"].map((value) => ({ label: value, value })),
      default: "5"
    },
    includeHome: { type: "boolean" /* BOOLEAN */, description: "List the New chat page as well.", default: true },
    visits: { type: "custom" /* CUSTOM */, default: [] },
    titles: { type: "custom" /* CUSTOM */, default: {} },
    previews: { type: "custom" /* CUSTOM */, default: {} },
    projects: { type: "custom" /* CUSTOM */, default: {} }
  });
  var panel = null;
  var items = [];
  var selected = 0;
  function livePanel() {
    if (panel && !panel.isConnected) panel = null;
    return panel;
  }
  var controller6;
  var unsubscribers9 = [];
  var currentKey = () => isTemporaryChat3() ? null : currentConversationId3() ?? (isHomePath3() ? HOME : null);
  function sameKey(a3, b3) {
    if (a3 === b3) return true;
    if (a3 === HOME || b3 === HOME) return false;
    return sameConversationId3(a3, b3);
  }
  function compactVisits(visits) {
    const out = [];
    for (const key of visits) {
      if (!out.some((existing) => sameKey(existing, key))) out.push(key);
    }
    return out.slice(0, MAX_VISITS);
  }
  function prune2(record2, keep) {
    return Object.fromEntries(Object.entries(record2).filter(([id]) => keep.has(id)));
  }
  function remember3(id) {
    const title = conversationTitle3(id);
    if (title && settings17.store.titles[id] !== title) settings17.store.titles = { ...settings17.store.titles, [id]: title };
    const project = projectName3(location.href);
    if (project && id === currentConversationId3() && settings17.store.projects[id] !== project) settings17.store.projects = { ...settings17.store.projects, [id]: project };
  }
  function visit(key) {
    if (!key) return;
    const visits = [key, ...settings17.store.visits.filter((item) => !sameKey(item, key))].slice(0, MAX_VISITS);
    const keep = new Set(visits);
    settings17.store.visits = visits;
    if (Object.keys(settings17.store.previews).some((id) => !keep.has(id))) settings17.store.previews = prune2(settings17.store.previews, keep);
    if (Object.keys(settings17.store.titles).some((id) => !keep.has(id))) settings17.store.titles = prune2(settings17.store.titles, keep);
    if (key !== HOME) remember3(key);
  }
  function dropRecords(record2, id) {
    return Object.fromEntries(Object.entries(record2).filter(([key]) => !sameKey(key, id)));
  }
  function forget3(id) {
    if (!settings17.store.visits.some((key) => sameKey(key, id))) return;
    settings17.store.visits = settings17.store.visits.filter((key) => !sameKey(key, id));
    settings17.store.titles = dropRecords(settings17.store.titles, id);
    settings17.store.previews = dropRecords(settings17.store.previews, id);
    settings17.store.projects = dropRecords(settings17.store.projects, id);
  }
  function visitKey(id) {
    return settings17.store.visits.find((key) => sameKey(key, id)) ?? id;
  }
  function capturePreview(id) {
    if (!id || !settings17.store.visits.some((key2) => sameKey(key2, id))) return;
    const key = visitKey(id);
    const preview = {};
    const chain = conversationData3(id)?.chain ?? conversationData3(key)?.chain ?? [];
    for (const message of chain) preview[message.role] = truncate(chainSummary3(message), PREVIEW_CHARS);
    if (sameConversationId3(id, currentConversationId3())) {
      for (const turn of listTurns3()) {
        const summary = turnSummary3(turn);
        if (summary) preview[turn.role] = truncate(summary, PREVIEW_CHARS);
      }
    }
    const previous2 = settings17.store.previews[key];
    if (!preview.user && !preview.assistant) return;
    if (previous2?.user === preview.user && previous2?.assistant === preview.assistant) return;
    settings17.store.previews = { ...settings17.store.previews, [key]: preview };
  }
  function candidates() {
    const limit = Number(settings17.store.maxRecent);
    return compactVisits(settings17.store.visits).filter((key) => key !== HOME || settings17.store.includeHome).slice(0, limit);
  }
  function go(key) {
    close();
    const current5 = currentKey();
    if (current5 && sameKey(key, current5)) return;
    if (key === HOME) openHome3();
    else openConversation3(key);
  }
  function thumb(key) {
    const preview = key === HOME ? null : settings17.store.previews[key];
    const lines = preview && ["user", "assistant"].filter((role) => preview[role]).map((role) => h4("span", { class: cl11("preview"), attrs: { "data-role": role }, text: preview[role] }));
    return h4(
      "span",
      { class: cl11("thumb"), attrs: { "aria-hidden": "true" } },
      lines?.length ? h4("span", { class: cl11("page") }, ...lines) : h4("span", { class: cl11("fallback") }, icon(key === HOME ? "plus" : "bloom"))
    );
  }
  function card2(key, index) {
    const title = key === HOME ? "New chat" : settings17.store.titles[key] ?? conversationTitle3(key) ?? "Untitled chat";
    const project = key === HOME ? null : settings17.store.projects[key];
    return h4(
      "button",
      {
        class: cl11("item"),
        attrs: { "type": "button", "role": "option", "aria-selected": String(index === selected), "aria-label": project ? `${title}, ${project}` : title },
        on: {
          click: () => go(key),
          pointerenter: () => index !== selected && select2(index)
        }
      },
      thumb(key),
      h4(
        "span",
        { class: cl11("meta") },
        h4("span", { class: `${cl11("title")} bloom-truncate`, text: title }),
        project && h4("span", { class: cl11("project") }, icon("folder"), h4("span", { class: "bloom-truncate", text: project }))
      )
    );
  }
  function pick() {
    if (livePanel() && items.length) go(items[selected]);
    else close();
  }
  function select2(index) {
    if (!items.length) return;
    selected = (index + items.length) % items.length;
    panel?.querySelectorAll(`.${cl11("item")}`).forEach((item, i3) => item.setAttribute("aria-selected", String(i3 === selected)));
  }
  function open2() {
    capturePreview(currentConversationId3());
    const current5 = currentKey();
    items = candidates();
    if (current5) items = [current5, ...items.filter((key) => !sameKey(key, current5))].slice(0, Number(settings17.store.maxRecent));
    selected = items.length > 1 ? 1 : 0;
    const list2 = items.length ? h4("div", { class: cl11("list"), attrs: { "role": "listbox", "aria-label": "Recent chats" } }, ...items.map(card2)) : h4("div", { class: cl11("empty"), text: "Open a few chats, then hold Ctrl+` to switch." });
    list2.style.setProperty("--bloom-recent-count", String(items.length));
    panel = h4(
      "div",
      { class: `bloom-root ${cl11("backdrop")}`, attrs: { "data-bloom": "recent" }, on: { mousedown: (event) => event.target === event.currentTarget && close() } },
      h4("div", { class: cl11("panel") }, list2)
    );
    mountOverlay(panel);
  }
  function close() {
    panel?.remove();
    panel = null;
  }
  var isTrigger = (event) => TRIGGER_CODES.has(event.code) || TRIGGER_KEYS.has(event.key);
  function onKeydown4(event) {
    if (event.ctrlKey && !event.altKey && !event.metaKey && isTrigger(event)) {
      event.preventDefault();
      event.stopPropagation();
      if (!livePanel()) open2();
      else select2(selected + (event.shiftKey ? -1 : 1));
      return;
    }
    if (!livePanel()) return;
    const handled2 = {
      Escape: close,
      Enter: pick,
      ArrowRight: () => select2(selected + 1),
      ArrowDown: () => select2(selected + 1),
      ArrowLeft: () => select2(selected - 1),
      ArrowUp: () => select2(selected - 1)
    };
    const action = handled2[event.key];
    if (!action) return;
    event.preventDefault();
    event.stopPropagation();
    action();
  }
  function onKeyup(event) {
    if (event.ctrlKey && !event.altKey && !event.metaKey && isTrigger(event)) {
      if (!livePanel()) {
        event.preventDefault();
        event.stopPropagation();
        open2();
      }
      return;
    }
    if (livePanel() && event.key === "Control") pick();
  }
  var recentTopics_default = definePlugin({
    name: "RecentTopics",
    description: "Hold Ctrl and press ` to switch between recently opened chats.",
    authors: ["Bloom contributors"],
    tags: ["chat", "ui"],
    icon: "clock",
    enabledByDefault: true,
    settings: settings17,
    styles: styles_css_default8,
    start() {
      controller6 = new AbortController();
      const { signal } = controller6;
      addEventListener("keydown", onKeydown4, { capture: true, signal });
      addEventListener("keyup", onKeyup, { capture: true, signal });
      addEventListener("blur", close, { signal });
      document.addEventListener("visibilitychange", () => document.hidden && capturePreview(currentConversationId3()), { signal });
      unsubscribers9 = [
        onRouteChange3(({ prevId }) => {
          capturePreview(prevId);
          visit(currentKey());
        }),
        network3.on("conversation", ({ id }) => {
          if (settings17.store.visits.some((key) => sameKey(key, id))) remember3(id);
          capturePreview(id);
        }),
        network3.on("conversation-missing", ({ id }) => forget3(id))
      ];
      const { visits, titles, previews } = settings17.store;
      const stale = new Set(visits.filter((key) => key !== HOME && (key.startsWith("local-") || !(titles[key] || previews[key]))));
      const next = compactVisits(visits.filter((key) => !stale.has(key)));
      if (next.length !== visits.length || next.some((key, index) => key !== visits[index])) settings17.store.visits = next;
      visit(currentKey());
    },
    stop() {
      controller6?.abort();
      for (const unsubscribe of unsubscribers9) unsubscribe();
      close();
    }
  });

  var DEFAULT_CHIME = "data:audio/mpeg;base64,SUQzBAAAAAAAIlRTU0UAAAAOAAADTGF2ZjYxLjcuMTAwAAAAAAAAAAAAAAD/+5AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABJbmZvAAAADwAAACgAAELvAAwMEhIYGBgfHyUlJSsrMTExODg+Pj5EREpKSlFRV1dXXV1jY2NqanBwcHZ2fHx8g4OJiYmPj5WVlZycoqKiqKiurq61tbu7u8HBx8fHzs7U1NTa2uDg4Ofn7e3t8/P5+fn//wAAAABMYXZjNjEuMTkAAAAAAAAAAAAAAAAkBXwAAAAAAABC75HV3zMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/+5BkAAACVRhUHSTABDSjGMCkpAAV+UdIeawACK0LpksSkAAAEhOaEPa6NHqgJgmK0ewQIGLv//sYTJ34iIgmT1iAIEIWAAAQDGCAY0Qff/1gh3+CHKAgCEuCBzggCGCDv1B+CBwoCAIAh/V+UOQ9zXRtyQAmCYrR6ogQIEc5//wIATFaPYIECBATo9UFAIBgwuCAIChg5BwEHbi4f/8HAwsHwDJSk25HiBkEDmrGDRlRGDE44BKOErcpXEmnGLGAUG05WF48gSBebi1am1KjGgveDHroFZEIH+QlCyxGABCC1VCrlYQwcS/xhYcVnMtqxl77WNr5RzmHzZUqg8/U1m/KljFqTC+2AvdPax+xen21StkMqhq/RpPXb/zWWUNT3/RRXmMps9pZ3O9/63///f////ludLKoDcTe+frn/9WK////f//5///9mm3sjJlqb/oAAADADutHY8i2rvky+59Wnn/WFTxDiS2ttrIhnfxrf7Mnb/W//Qd2f//6FQAGgwIA8wGC8yEK82ysYxBF4xNBYtMMgAYMgIWAAMFABRP/+5JkEQ/EsUDLF3aABDKiOMDtPAAQMQUgD2lnyNOKJE2hNZhgBLlJIHAFEFOSmOwiZInTghEAKPAyAMLQgs8QUegDRAHQegDFRXhKYuQc4Vs6AyopETAMtC5SCl1kjKtSZmiaUjYdQ3xkiBEyasgmatRukZJoomSaa2Z3IaTxs6/SQPKqZNu/2Vrut1oFE1DJXgYfkVJ/DUDvkKlToxygu1h75KqdrK18fst/G52dizb96dnVr6AhuiQkgYmYMlRjQESsq4jt+sq7pEgDDAYAnMBcPoxGW9SoBkAgCzAPAmLppEGcIC9AsAAUWMjCR6ZgX+uMmcxYz0SyC6YUBui82kcFEwYCE74kHeVFVLkakhmmB5ICYhyax52KPWdF51FySSw9AfKi67ZzLKVh+Wk1EhSQTzKoOs3TPtlu6qRdXbL//4vdw6Euzej3qgBhvXWL31LDddiITD0UykDG3Wld90OQxTW6DaFlYKlkTE9ntf+HP7XNp+v9uvp/9nM8Mf/0qgAAWpTMLFIjAHD9M9NeQ+ewYYCiFWDIwWaP2luULS7X//uSZBAEQ7AqyJs+yAA2Yojmc08WDBDPKu6YVoDyj+OJx5Wg4votW6k/BszLpY8MCsAl24JWLAZAmadDzPUgiikv9f27mVvKrzP+f+eFXHv5Y5V5rWX813/3/953v8zn7+UsD4SH7Fg4Bj0+nfrYEXu/i/+j+QkfxWsIABAALAJSkwCNArTQceWqi5hKXoOEIaa+WkYu0/NG+pNU2j/q7rLMHW06PyLvCaKu+S57d00yBVGWbrCCoAmCw2HuVlmHwJIlOqoS9iE0wdAqnhtKmG6duLiSrOa+XU9jP8qHkYWWEADDtNT0aVkocilq5lSCXTht3M+ohle26/tQoEKDlSpiK5LXmoNR9+rT/knf///SSpgIVjoAAA/O35oqA1eRICqJxwqCAuL4Ajqy9tbROzs1Nx423n7XVgXYEt8MWxcJBZ1c//qvSo539TP+uojBJFtONfDgGDAvArNG8XwMC7DABEN0LEApdEwRAAHVRgCDvxeH1Y+nPccMHZvd5vRcZXOapV6llhp9mtaZl5p4fLbDiHK91/2b/v/QkHQNF1ytzP/7kmQqAIM8M8q7zDLkQGKIxXdsGg4orRzvaQfBNZSiye2sach/TduWyiQFZ1p72f9v/p1OH6KwIAADgeC4HgAzj6B1TOB4uuDAIOKENDAy0Jth4DZYsh15xnyjOvVb9hc/arPnYNQMmcJBj6VQiIs7txQ7+tQD1gEBQCRkDACTAxACMJQI87Bh3jESAFDgZzAQAnQfBJAEvAL9UaZSFyUUliBCD4bi0JlMr61G123YjK8nLTofOu6U6FQ8JNUwxLgYHTkI2KJURTY8tae2+F/ruHxhYw0PrEqJJQDUuzq8n/1/2qX/1e33gEgA0B+XYMEUHU2PQajZREaKTDSkMfEEJgiiddKBgDBRKEPzCLyfR2jc1WshyM7TPB6cBsf3DsOoGsW13193/9f8Q+b72X/bt8bl3UwaAAxQNpVzZIYAABmBuEQa75oZ+SRhAJhRdPPBUaf8oqOXhUKjRNQxCoDhyD6uUxAsUMEkExhQ7BKIFFbF8wHObTZGk6KlOgtmbZS1mKVkfrbsyVMuFRuxoUJNgClF3+M/9tFSPd6QgJBm0Bj/+5JkNYjjLCtJU9po8EpCiKFj3AANkKkctemAAVYK4oa88AAzAGm38T4amApEPwIXwaDU4zABeOSJUIEDrq7YrEU/4AoG8tzdHHYu79vCgxYK4jXIelk9Z5lAh0QFDhi1z7RTyVQCfFoGwYKAHBgoA4GCySObCToBhuB6GH8FYYKwBiDac4NBVMJwEgwFgBAcAACAE0GYHa2TADEPMiKF6MYQQk0z6I5YQAJgAtw5wohOGJdLYyRxSFNaVt6JfZJkj6zhiTCK0ldddkK7pJGDFakCsbvQYIYFZgcg3mBaLYauqEJhFg9mEaDWYD4M40DWCQCACDAYrIIZgSgEpFhcAuk9Q9MxLq08IkROyHRGrAsSovgGgl/JNHXBkwZ9DTBXeMt7M7S9RH/3KgABEnU2I3M4QslnQ2IxYBCQAWZIRki0OwYtGJmRuAFQk3Rk5ZxEysYxETRoWcE/kMAjEA4JqLPD8hHgb+HIBYaI6DCwYwFKC5xcAaAAcAG4BgAfghIACsyAHDEnyuXBZAuQcAAyw29YuYCpADmBv08/FjHAeTLj//uSZDuABgFfVn5mYAZeQ8nPzeAAEFVDQv24ABjKCKcrtCACBaMZBxQcsTIof+mLgJxB0GNg1aTtSSf/GYPG4lAiDEXIuT5RFtLQ6xYTXO//FwGpuQQnGLhcNEkC2gZMnZJzEx/////LpV35BIAAAMSEgFAFAHA5AYDAAABCpmriAUWTRBIACILOJ9EB1UOqtJbJMxgZZIeHJZDLiSGVxvLsceQGatzl3/48UPTuuZUlh5u3avf/n09vOWWPxoYveNZm9/4fy38+X70iAAABTgkDNgoMma5hlh7HkhU1WctaVO0ZgT6rlDAG7D5AjU6WSKmpdMWWuYmBEwFEZE1JoixZFygWRJjUomiR+s9MiLFYZ4MTOkklr+pL9aJ5NZDieSSfbX60S6fKJGC5SqyJdJ1zEZUgpdZfSNkkknZnRWYmqLf0kkkkaq/60WWYiAHAIAASQttRwClAL1AQVK1iD3KbK2FAWzjc1ayz1qt/Zop9AY/Ev/3Ld/2dn//7nf/WigACVKC4g0AZgoFxtJBp4GCQYR5gYAiCyYsJIQCd9bKCjP/7kmQQgAQEUEwbuVLyQmW6GmWCXs3A11WsMRaxUZapKYGLRoHCeFBxh8NxqjmYhGIfZ3GLHI9K3FVBUmH5l8PuEBYF1XpE8C35fbzpd297pQFRQcyZqnuYkbaqujD4uPntPWo8MMbmJNBeAiJznaitZm866XOYo6M3a3/RHnGu6tlARAIUwI2wAJukeM07FeWJrnY4utwO9YJBMcY695mbk8GgAgHDP5pSl5mW7+w4URzEcQyef3m6whG7EO+hG///Di24AQByOSVq1tyBD5oM+J6OzIrmzlijmFDVDlg29hl+Xga7Enennmq1rSJqEpUry1HRTlT6iNLZv60dA3NKlwtB8IxKPgiZdgaZtZ7a71HT0B0dfH9fJTz/Mr4rKqvzKs0BboqjxIO9cFaukq4l/SSWggs5GbIQFDnw2FRXvzFiZtQN2ck8u1Mw7Td+mtZ1alDamW6qWzFPTZbpsu/zKVQNZBSk5SzKsK7EwmbV3RVu1Utq8DYYCHKvvuYD/KAhDv/+6v+GqgBqACAJEIDBgRAwmt8NsaOx4Jg6AqGASBP/+5JkDIwDpDVJE9pCcEVDKRFzLyYOwNccL2BtgSWP5SnMoKCXFAwCQOACAzd1hHRAyhQLb4Bw+afiC1VY1DUqLzPdXkMuh5ASBjkszis1hFXBTdbNK7U0C49Md1UtLTfMDaul+ueOqQ0dZk8vvs92yb84kHDSZJIPFCTWKRiGgKCyaL4JBQPqZrWHEoLYcW8JjBGCfRj8gxQjSyOJOFe8gXPt42q21IC5g1wJaC3K95Z7GFuZoI3UZbOtzt9YIlvxreJfsBAwAwHDAsALIQnDlHKRPH8MMBGDGDMA+YB4EAhAfQfMFMC5BYqhiiQDK3ZwveazOCuGfLyQM8UZfScq09lp6wxijLJFdmZxUcaYixeYlcbhUzWp6fWe+aNKesRFI+G079hiCCmANUPW5ckyoQCFGkFn/+V//6kESAAFbd+QzQiLATNzIAb7IkPAaO0VAGpUKGwgUqHtpRLKr4MZIct41ZJccIwYXo2z1jfh57r/1i/mShMb+mf/1C3/7v+////3VUAD4Acl13U3FgFEQTnJB4HBUbGEgTrDKHJWMREp//uSZA6Ag0U1y1O5GnBOAykad0woDQzXIE9sqcE0DOMBnuxAJ0Q7pq4PszEoMo5iWsDofsQ3zndP561rXcPxqYs8cS9zZIAAwQiFT6vZsW8yJewiZ8BVj1n/tfeoCYeDhTHGLERLehWPCav/6jH/QAABABTCFrSAwFmumcYKnCrAmF4EAQyOhwoFesS3QoLZhbfjLnrYLHfhR52WFH9ezzIHX5TfqZe2ip16T8r3+oSbrbwG7/9n//9X2f0/WAsgGAeBKBgTTA1B+Mjc9U2eESzDWBMMBsBWTmASAICgAjBg+cBkWNCDozDBI2ryne5qzzXJHeubuwBem0RIpblungg1SCm7EYnCJsUOJwBIOpLXQg4qGzClLmqUyi7XR2yUNaezo3GnGNAdGZGpivHuebGKIehwiPBwNShCGmeDjUADzC285Tuw0UBbz17y25RK5DBcv7cqPvXTOp+2+YPrK3JUnGJZu9hcqw1fDlNXr1pT/+0AAjABFKwBwBUGgCGAEDSYcpXBo2hemEKAUPWl30BajRWPNDGLnVpuIsy5TWmtSv/7kmQXgJLhNkrT2SlgS6UZB3dIKgvM0SlO5WVJRIyiwY7sCKIZw2xyw1AUrqYQERMMAadR27rq6kV0ZHV009t5RBJlftT3o7HdSnUUqLb29QBAA4AACAGGalkjMQ6z4gFSIzQUWCoQwoldxihrYhTkDm0rkspaVDUvsO7kiJPxMBKDiyriRgbAJCFuNrjHT/+3NwNv+GeJvmblRRgBwIAFkgASjC4JmAQ3HDWcm11oGCgejqzSy9hclhyvBysaLkMugxT0bmqzVUCxMtd9julVGZiBMKYBQ7Ys2OTD3f/SKqTWvKIPVPna4q/ceV4ue3XP8XudVOaSFKirGaRggFx3N17aPq9zMYxOMMCAMZmcCqFAGfi2wJ3hoif1/okVg0tuwwuaWVpNHZfS7rTLdcaTC3Mzi32fqBvHnapZbnS0EtIlTStWzuB539FrFWAIglEQ7LAAmOVAAYFCZ0GNH9ISYwAiWSPAQGki04MSoB2r5HZWF/WfHTDpHfP2Tk/F17NVtU5DVXlLKXOrFO/soczOo7HeyF2TWAwxrm6+nHLt3Gv/+5JkKoGSvijM64wbalEFGPd1hWoKrNFNrSxv8TwUIwnttLDtfWwEEBwASLCF3RIHDNZAzoV2DEsITAYICECyQHIuiQ1gdHBrsTuBQD5P25TUudb57Y1NrrKdDQUjg9ZjAzYXf9DdtMiaWs5ho///////0f/1f6YA75JY3NW9CCUOjUg6IFoScLTwQFTQMYPR2JBqbNn4m6xJdBOOEsnqU6dZUOfMQqTTEJVua9S0/528Pdcksjtm5VSRuvqTxJKnOfXkWP/JNllFEpbVAGlWBgTTAlAWMOMRM1kgjAUKaZeIBiwYyXqrFxXIAs8HDFuKT63qO/LXsprF7BA0WxwYUIdzSswMRPxKhOEDcwNTY6okOnv/6bT3ZlsamioAgWlskB9oZRuPNbzGZxN2CGUv068BUsSlUlL/q/QCOE3FoTaOGtB2XKfJxH3mtQCAQdFYSAEh1H07E4QgHSkZY/FLPwe7kNug1VrzNUry9hVCjNBIAjIcFIkKbuA+Mal0mn6RSFfXoSEF4CDFUov18p3ZMNOYePBzVnjcB5eFGEhqrY0q//uSREKABEo5zUtiZw5+xzljcwhuStzRMa49q4mOnGZpyIsJqZZbOQAV2gALgZGUKjA8TazKnAHBGQAYv7F2SLDq7IAmRAprCJivILYI2NTeXw5H3XmIpMSyvL4bRPTrfBdEFOI9aRa92h17dS/UvU9yMVY3QMPO7VLi0jHGHyJ2JbGKWfqUWfGiv1FKLhQHwXsZOlJXv1wLsHALBzvowcAKCIWfCPMAACIkACZ4AUzPh0Dm6k0cQPIkFF3wQqaDWAPnMc5unIuWFigsLBqLG3jG6wG4mJYab3Iqm0kLRq2bb7pIAAmB3HWel+oyqu1jhipAxNf/+kay+UeJrbACQBBCVcAOE4A6FTby+P6JkFEwaAatjJ5VH2vEgBURiS1o86VJTV53C13lazcta9mLqy25ecJl0dVpi85jnbRpHS6WQMUNtHaZGyLJUtz6X0DB3ChhX//dgokDDOUBQpAICFRaAAKNSAL2+AFNoQAIZ1lycNmaYXgAXxVuaLEnLhtQ0iBOlaBFX8PJBwHAGtCPeo8HG57ceLAZKi5YQom0Pflfe//7kmQgAQKeJ8vrpkOyT+Z5TXHlagqg0S+uME3BHIzotPwwLty6Dq6+dfxh9YlA3msgt9fRPP50AAgKABl7MAUrPVdAEgniHEYcAbJ0/VU5lksgGQITAX7NRbmdtRKd3TFKR99/t5bWKsbuGDlRb1TuY5CW6lAUc/7dDs2ujyiLbnOqk0rbqKsACFIkLfIlKCp6mAGMa5lgBBbIGXskc13nGhkoB1A6Erhi1cu+juWjG1aRwm9WttjBkNRQ1hOprvrtnNy3U+mwI/aZ55pkbmEsrIVuFcyc+V2cd9NcAjkksb1kAAH6N6uiYdIxhAW3aLU7T2QkgibDglmwDSdrJcfoIQX40quwJTt61+XuKSq5iuFp0fYVXj4nUem1hEJPrUqm2AYAMRABLEACYAcBAEmAOCIYzxW5pfBXiQjg0B8qUtNF3kdtR4mBKliOaFfG1IdkadwVuvCkYE6kpPW8Q+ZjGIZbGFkrdXxwd6jZqxDrVh1zLYlNCxIIW13hRaZIAAABQACwIQJmJBF+TLMNgHZYsWwQDBcZPb2vWiQABoNKa7L/+5JkPwCC1ihI089bUEmkCQ11gmoKnHMfLHXhSUGMoondPJhytvQJxigg2K33nlMBRjZdnHdZRtLtYmb6k1aGcx+bb/1f////8iAAQAP4AQTC9CoQ55X/h/jZ5jaIwCAWXI3tPSrdJEIaGukOhUpmVYgI9xcIsbEei6jNh8rq+p2xyVoOE5cagTQn33v7rqbT8YtxXB3lbDAJ4b70+r9AgARgHhwEwKFRo9H53J2higLoBeIbmKCqwB0lgoXKD9GQtjkG9dkaiW9uaXn+pzjXBvQ3PcOKZTSIMa2fmbF6zRciZY82S/Lf+S///////30BgAcYDDTzAEDTCIVD37DTunBjGUQzBIGESi2CzKy/GeEQ17PT8vJUJ4gzA6kvTj6wngGeVnlGCKJINiIqzACra0lIDvKpLhQLTKAbD87e1Vh7///6wFIBDAwBgAjATAJC4yhqqF6mE4CERSzBBYYcYxYFi4wME8OEJJmA7gtxPmOR3G1W8rTOhsOPPd5AV5XPY20FrzleZ/U2j/b0ADEAApGwAiMTAAlAN5mWhaGj0B2T//uSZFkAwqodx7usE1BH4siie08mCoyfIU9kqcE9i6JJz2hACUDQHZbxV6mQcDfKow+FGnWf2e1T2qbXbPM+a5GqryfnfwtVp9R+V50OYFMzJShTs6zKIoZ1LY/SYgcBa/9OkCABEgyAQYYgEJnOMG4WMmYcIDgZRS1jT7mfBPMu4f415PIVuzVWwvP92q1q/9uHcVJW8a2ohG7ywDbQ9Vysijz6hCWlyZV5L7P//////9YMwCkAACEkwNBIwmFU+WcQ67pcxVDowEAdEdIlfBftWsZAQWD6q/RErOoE+zNr6LE3nOlCeCGZmeyS3T5VfElgFFysze4uuZWRH2Y79kcWD7BIqCyjAIFSUNjFWJzYD8jBYXSECC3icCDoKEx1UvyIzIeHBKBR5JUKUne7NZQyIxhuBdaB2EdaVjtUrwoWFgNc+xzPi9X9myz3f2gGNAACECBwEwuMh+nd56jdBiSHoIAggBFORgiazJx0BBYQrr9dFwZW6Oxw4Hff7q7mQlvvEmYzhSY2EIa5o6EFDmXJjAibpAAFXO47IfxVgrbAAv/7kmR3gAKFKMe7rytQSwLoknUvaApAoRxuvG1JHIrjadykmADABpuNs9UgJAOZbE8euMKYvAgY4ogEa8uZiM2skrqkyWhRtVxMYN7mbK2DaVT/ggOik1AwxndWV19fX/17vYj///2evjYBAFIAj8WwBINpn4HNG0cDiYZQAxgTgAgYCRRFgKEDXxAYTxxiItYVy/8LhuQS+3Wprk7VmYEdi7cprV2Q1ZYXnZrnOxYPocyTzWdaO+YzapZW3mlg82sgCF1YgP7/7spa0tEyaKjp5XDhMul+1QtKVd0SEH1owaADOdpwRKKZw6q4My8j2XI0bLm/pbu1t6f/q2//oDgBbdodEAnHCOfn0+FmLYaGAQBgUCF4KmDgHlJCARQN8Gv45Y0Au+cz5ictPtRMK0qCTp6SWWytJeQVDmSIuxcZD/mx9+qpFlXU/65BFAAQACCko1EBUAwYERoEcpghSRUDkLAh0OvBlKVERLBcPgxSbutTOYHWMbvMP9KMvOoc7OLGgJCI00DUx9XXuyf/+rVv9wy3/Z20f/RVAAgAAVkADBT/+5JknAECuChGM9k6cD3BqU1yaVAJxJ8YzrxtQTELIundMKBwKDmaQ4Idm1EYihOLEAZNK1ihMfKiqgR9Q2ytIdjCsMNbV8JCGe63XxlpuLiHXZTssct5YmNhY4ff71eJ9Me2wXg9bUk31G6BnGbZpr436evxiOkBhBQLQAAN0SURieH5xQaYGFwiOggfqH1euIm2TkjE5WYAWoioifQz9yT9irDCVWSHWyooWD4a5PKrHjek9JwCBCFoByoiYZju0AahIDkYlrrIYjodG90enmQMhxQlAFo8qVrRSQkKOw8CUrgOxFcZTlnz6+f/3fuwH0d8u/w6RLM1r4svlrVTCvHFGsSINUpHLHga////9n/I//9AQARAAAUrQKAAAC0wCW48RRUxXA4iaKgRIf8MGwUlKUwcIvVaia245ap8xPmtaMa7VpcWWSWMhx/C+cGetrfWPmvtBHpQ1QxAah0X//////////1KAG1AHw8GAFIAMMCRfPu8gO9ZTMPwwBABoyJ95oIYMEQKDwdKOj2tKJy8fFSJddr+lx1cBiXIvbLJ//uSZMMAAuAoxtO5eUBJo+j6dwwoSmB3IU6x7YFPDuLd3DygCHkdI2Kigk2M2tQ3+ETGZ0j/+1kGZ////+z9nrYAqgcMgaSi4ZPVyYr5IFxBJGgqKWgVynZYJVxNmAzlOlCme6hkiq/OX+qQ08wva0hx3qGQA0WZY3EZ8wSD2inVR9P3d6t3//+/6KaQKgGJyNuyBQBMKAeP8IJOV5mMUQnMDAORqUi1BGJ0EOQ0BU41LZ9MaYfR4mY0R3nf0sCVgavSsq8uUJxNFIB9NJG2qIVD1a7Pdbvu/1erXExv+3/6P9LhYCEUVmL8GBoWmc7PH1zMmOQECZzcFv2+FqwcMtK6VIBFOFja1a2uWkqzMFzAFzBa9V5+hSFAv91l4hygw20MAvR1adun9X9yUf1+n/6f/7YEBvgoCYwJgFzCHBIOFsXE4/AwQ4okHBjAYCyWl5TKQb8RzETd5kbws9pIkyFvZXl9rCpepHfiRugwI/tDcoY2pWHDv/TxmccBASKr3LNDLDMRD69oOvX3+QdEVFWuz0o5Vc27K6G/Y+a7kG+fSP/7kmTbgMKsKEbLrBtQTAMIcXcvJgsAgRruvE1BPQuiCdwwmO6iCYRgwAZrQFZ9+npjmBgR2TKbqmBy4MHZj4Z2MwJ1tbVPqzp7WmLwV+EG4yXgzV749kdCzLqCEdTb7qd733p8Vmmp/1F67PryOaV9CvUn932ACBlWjGLNmIwTAszW6QuM+E28wgQWDdUtepugCLOo1BQyQcDQG0KLNyi9PBV2nn6OmpKlhpCeqGVPO02VqUNZSAh6BNTVPbpb/467jasNJHOSxSYs6vv+7R1p//L/+53SPX2bGp6jNYEAgBMBQUNyTZMH4+GAlZgOAizel1oSKXGq34DA4RI8t8ajah5ww3Vw33lqQa2TI3nl5wwslFVopdo7dSNX7v2fqLf/60f6qkx9GyoBKaBsA5iYCYehqFsBmhKf4YNIMpkgIOsLRMGrOAQaWvD0gb63N5z7rym3fxtdymIzBqAGzen9RJ/XcJcL9llixLqcLPPFjhhCruzfa1Kt+Y/30O/3GcU463uORPX7fpckCmqZCyAlBM1iJQ58Psw2AIuGo8wGXJf/+5Jk9gDDbR/Dq9kacFLC+HF3DyYMxG8SzPsAQTMLIcXcPJgSIdAtOGjCEEzEp+0zvuSEtxLrT0+ospGU+CRE6Y2CrF2++h3uo/lGUhRH03eLx2vt3opL6apm3rHRQgoGCaMGaU0wB3vCWmL8Ake9iaRcRFgKDMwOXmMOhCGdtJGhRUoHvVNALtw67k9ffrCdXUyMEAICl9ijdtEZZYjSkwyCYds0dTLO9lUz7TAqeKODBwFQsYUKhMq5qRatSmRC86uOXpvDuEm8i776xX51hT7dOoIGq6SNgZKg0LFc5VLsDDUW9LhqWTbX5YSNVBNPoTTPnjWx539Nny+c7/0sreAYbAmwNpVLpvv6s0tC6LCBUS/2PKopKJlpOHEkeRvv4kuQMqqdTEFNRTMuMTAwVVVVVVVVJNBQsuYJAexkSNemvmmyYZINR3ZmSYpuhOOhUdBmhaZnDjtWdmmeuWSyWQzGNv7lVyU4a6FCvZKr1u2xBsa6FYX+lt2nnChUFyL1RVLpFKGtFzDBYdngApP5ZHmPf33MfANTH4HWKsZ9QlaY//uSZPsMQwYXxBM+wBBPwqiSdM9mDvhvCA17QEFKiqJZ3DCYejhDuBFkV8qHkoBmXxAGGkPDAQqyEoU+82vTpYypZSn5eNLwaoZpuMdl+Hscu7uZocgOPwVSB2i7zfS0qHIX6dOtOgg4kk1iB1y2k9feAlaf+9+5typj1MUkEQEV8y5vDAkSz4/Pj125jFUMwxhnWj60xLt+EXkx2WsymFXFYm1OPoMlMxdSTn+PU47gVbFauxynjH1SGJzm0CpI2Mev9qfXT26rS7QG+4wHWH2ZTchjlVjXmRSn3N9iZsAERm7jqzWTGMVHE8soQ4YLfYBDcfTYiiictvNAKG/Rn+zB3MXdpnrYQoeXJBohdy2u1bKuQ7//0VtdZo//3e//UkxBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqi2xtRmA0FkdVTUZ3vAhmLIAyTqzDDQoYBwOB6UdbNq30URXVsT3it1pNmUP5MbnZ2PsnZwGBbrXn1xgxxlOhgm1iLYUlN9qlqbufyroFEwXtKJtUXAdriSJhCFJdP/7kmT1AAN+F8KL2cEAVgKoYncMJgwwXRLO4eTBBYri5cGxmOphx12xySy0o+PknoOoKpegyXSK1pVkKntYwSrJEAiKWqAgbmibMHyaNmMoIE0TGRHhW5YOkLFVNZS9ZSI04w1a279PPvDuYsUuI13jt0KY2W+H1Z0PKGPe9707FoP5SlCyyv91jdlv9Wuz9nX/06VmgAg2VWhWkkk8LIAKB5yKfRqOjZgOBCqoqATrPnEX/Q8ZBGX1VhX71V7tlfbruCyiQGo7nxqtKAwguObpsHlBgXuke79f/5Lq6P9rp7++7/6aAIFVT//3ghtbBs02YhoJSqoIc6GxGtJ+0mhyAV6jMu9RBAV5eYYKMH13o09je6y76+/9+jf//3fot0UWTIHI1zCcBhOkoJU2V1QjEBB3MEgE4iAzOEUVFUEWir5CQhgkIoATLwjMFPA88Bxifor/c5KQqAY5C/ktvyqMrAHlrWJbOXJ3lDh3HW9VN0+OH9+mxhEDivExdiQVQSAxFL0rmlgBzVGlqvoYVLjzK0WzZbRHmkj2ixcXMOB++eX/+5Jk7YAD0RxBgz7QEFQjCFF3DyYKIGEfrr0tIOmKoyWxlYiPQSYTBVyUAAaqG3dx6BEVzL5iO1I0MHC/21fefcyyQAmBoFqx+BqMADR5xOokEJ7eVNYyIIRCqQrS7/xjf7NH/pWrYdR19/6Uf9Vl/WExKmsBw2YLoWxq0ndmyoCUYawBJ+mBGKji+VhmTihSmMtbZudaagmN17dmP2dzd6Jym2oE/czfp5+ISxdsO5SW/U3qnsDzwTcUPlB0We259TvZmCan+QJkFzmw3WVM2e1tBwj0K2uamxbhtFeuxFmoSjAoGTLoijtM9zEsBiICUji+0vJWqAJky3DbtDLRbMO3b/4l+NLxMaX3JJGUwhUr3+9SdEDPD7Sy8X/t/u/Z6U6qvZ93/p8t6jMJzS7DBOGxNjCTw0gVuTCvCqNLtkpwihwSji/xA4mCt+PI7IQvRBDau098BUMzJZJqWPqvlc8xLoVFITGFFHTfaLRqNTf279VodNhoiWYI5WgMn1FR7FiSOF72k6FitYlWD6WCzjtSl28oDD2ZkDgKkm58YlKl//uSZP+MhEEgQYs+wCBGQpi5cGl0DaxlDEx7IEExDmGF14k4PQwIlrTc0VEigAgrVTxJokIQM/scyXRBGEVgK0cgCRZLZr7hAM65XcXpW5Vha4rtRiGA0V1xd7r9+/X0iYtTX6Sm1us8phkiilQlvT5pFl7bEPr3eKdJDiIIwbzAaDmMcNlU0fzaDCLBXDgJCqAKhikzB6hKOiPDLnRia91pgRRcpU4+5pyXk5KBoZvQ+dPNIZiuffiWOhQaJQpr1NtlGpvNetpFtDmcpoeR1vqFj3dJLA6RZCnLTl5uQ2G1uf9b+skBomdZOHnB1mJgCA4D3labQssh9HV9qYPBsTpTaazIM1Prokg3mTpy6JZvnmecqWrU9ydYr02SG+lfRZX9/aYq/6Ltul6dW0yqi56sYLYgZlBvUHHoCwBiMDqsTJBC/xaVUypgAGXlK2b4L5lrMIBgOGH5pZyp21NWE9GCuv2bmJfKWQAoPFXmt2sqTSeLDdX+5jLl7OtFatrX3tiyr9Fi9ODe17HJ9SMWccZo6+teH6NMeNbc9nS/NXt/3v/7kmT6jIQCGUEDXsgQTWKohnDIYg0gYQos+YGBKgrhQb6kYN/6dvyd8KVxey4EiIJ/d8MyRroGGxyU/hgiLwsrgCLTNI8MawEqNie/BQA0iKMhInPO9v06P1s+7X16f9F7vbv8WehVTL3uBdB0YKgQRrsLKmgmkiYVYKxyQmyQhPVjQhb8cOUAV9LG5JyPAy14nevS/CQxPC/L4Ahpbr2R6fp56EOCr13pPHqu5y12rmYJZ+f/WYtMo+eNKgZTwP/xP+irfkNZO3bX9up+fd72sg461udhumuhft3f/sjuWvnp4toXoFxspJKtAayBgfNB2kG3YfftV7pY8dHiEAgIgxFs3zqya07O0YNgNJIz27+d7+jq6Vf/d/1J/3L9aUf9umoOyEAR1DAtARNqs5I0VzwjBvBJMA4BIwBwEwgBFImHWqJPFwLKul+l0W5NMiu67jPsxHjy55NbRDgYY0OfhzRkth9WQhf8c/0LK9er5VX8rJJ2tmTvTB/ck9fNrPbt6meeZa/M6X7W/qx8Mvh/szsVyyI3mdk8iJyuUyf8obb/+5Bk+I9D5xhBAx7QEj0iGLlwI2YPcGMECHsgSPMK4p2xMZj/g+yrr0Asqt2EKjMPDc/sow4sJsqUYIJwlE0nS8jW01t0vHvmmG098qDotoLWnZmvcHcTs8mheLfVxXts1XLR/tU25+KV1b0UaDYEFxEzTAmAAOBA0s2uhDwwWk4UEGTLASvT6b0tQjIySAVhhI9HphFKlUu8RYjDWh6m+Ima6hWI78ehvBWEsxHezRK7z/8zkd253LarCLl+1g3Lf6tl15V4r/+t5NZ1FuWGT7+8T5HDaWCPft37dfqY9SEjtQ1P9ufIuda/GVNWLAQBmH5UcXneYdgYogqYgGIIjkKQHE1SvDdJelMdr/b/Oxbv/204FmrG2O0t766LNlMlQdveTfKI16mjvtTbpTu++znkFGxAtf3GakwA8zVUyiAzAPAkNFMQo5FYkwjBYnhAh/ulAj1AIKi19dm9HQwzKt+H88ePD6bN8Itlh3o2LC+PM8VLJSa0UQrFnvAy1HIWADxhRjHFzixS5qTZo0UrF9trYYIpawWqWk814/F7xoj/+5Jk/YzEHWbBi88bwkVCuHJxiDYPpG8EL2XlCTUK4QHOsEigACDplQUvm+HnCyGyRMccCQrMzatKMCg0B4CTl5UIz3ilGO4E7YYxlAynLaj/EXOG1n7UkMQy3hJQaNXxe7u921Uz0o2ye17H2dtKP96Pu2NR/15sKIVslT6MGAVPmCsNgWEMLQJBgBTyQC6rdEyhK2NCCKkxb1aVQ57wwnAkyH6xJO2NrxSrE+tyAGFhYoqMLUCEegePABhYgFBi0ihckPQAZCOm8kXG1Bg+meqaPYOYtUvS8ahEja4Yl2ZYdSLIR5VcYw18lNhz4ViwoCQxJaLHqD4vlF2rVHD39GCAfVJwtA9Z1HNWA6+1xnSL2/2dbWWq/dzPR/29f/YuIghAMMAgCcwYQ5jYLTNAWTphqAEjwP4kCCqkrlsCzQqgKGQDyheCqLsuhOOZMxiP4w/Vp5I/hfcOY+ssjeecORcAjUIuzted5btXd0+t8KLb6FWM6UCk9PL1l7o7TQlYwYZatNLqq6OxphLTFQyoJIbRbOakiwjSnIVSfHkbI1lu//uSZPIBw5MYQzPdeIBIYrhAcekmDYhdDM6Z7IDvCqIJxaCISVdekTndDiZZQFpsNxri7GUVAY67Yq5Swhk4onCVaEBZlrdIvZnc6F9qZQIWsrM2zbS2Btjmw5zjAJMML91EW1xd1X01RG9IXscUr7HoX1X28t7rn0JfdoZY9ymLL0ALCuDAghzjLyDc11zDEKjAIE0DZKxNqLLwrGLwkk1IVWBPXUPaR1tKEO4MQG4/RrjWwGXW/x0GBGxpMeqKipU6Pv6TxpIDLGQUHBsoc7TCQiWJLYtKgIkJkhhBj6lt6yEzwvGANr1AQeOA73NvhZqdS10jgyI5+kLxkiQIoHMHQ1cKRSvNx8fjwLBs11d0oNschL9D8qlITUmKtIezPbx4vff4kIrVTaiVf67zWdQ8ov2MemsRhQQllMAQOQweU5zKvJiMDUC8mgJHSETBhDchgYWC61qyyymsx6vTwin19aVWqdmQsCVT89VqQ5GFTxC5W7l9ulk9HuNq6V/76a9Bqr+Dan/eou1lelJLr7WgY+wVYg673ft8dFqdyJ5m5f/7kmT/jMSoY0AL2BrySQKYYXBrZg3gXQgsdYEBHAqhybSgmN22hWmvq2svZl/Pkf2NFWAEUZYbUTbrYvUa4OhK6ogBZDn1CoT7Ipkmf/OsDCnVyjtnr33/edK7+x/5nV6nIQ3f+pNnWv/u+oWA5MAoBYwTQvzONXkNSYQMOFdMBkAkdAUWcuYhqdBSqUYyGhJgvT/U+32HSPbJ4zjITcEaCLbnsli/HYd4NUf0jUxCAjKOzaZHFrI7uaQkeYdSJ2jLmp552Q7Ry39+tkkpUnUyctCZqDRWIvdsh8VA37+VyNCnigfGxcrZnwgSa1aUop385SXBnJXyMhMIUywo00tjj/HEmRvq+wJ6b6fUYBWuptvTrf7kIFh87WPkr7JWR3J/6dnkGevRjOytn2dXxo1CORp6qkaSgBcwQAZDUEO7MicYMwSwCBoCEwCwABUAIwAQEGHypIBSIxrL4CvclawoUhrXiLC/Z4hAi/Ihqa2JqXCQFmiqKMuruoufT4vzvG2zu69rFSKfVyOHzPhf5MFhRZpe5Mp6Opii17g6c8+LJxT/+5Jk9IwD1hhBCz7AEjiCGLptIyYSDaD+DzxpyN6KogmzKOC5ZTEThVSrqueh338iPWwuZU3aunbDH4TXSz+CQ+KCoQ14u104gIOjZg4HfyB3DEYJHEiqqWd7ZluMIKu75yhZQ2w+OM9M10VehP7/TsLVkBUGLgLQl2nuyLuncKdEWWRcisJgOgNGoOQ4Yl4vQJAFFAClL0e2RLrfCErPbWKLRddr0EPzG6K5925NfUcSCGPQ5MYWbETl4iADaBfmrlmtTayz/fcKf0wnPAaCNw5gLIMnHJbIxnp41DGQ5EnUoRLyeRjCA51bM5h4UW4MrdK0qP9oXuOhyEb8G45tLgAICnEkkq1lpRo24DsL9i1wWpHGJXpdjH/ZCX0aAmlaSQylL5juRfs/Q9tmXV9Xr37X/+6Lf6OiIMeAIEYAhgHATmnIG2ZEwUYYBoW6j8mTtL1MLGgDjLoex+nIZhuMLZJSPiFSrU2DlJUxtU/2qlnbPFvlEcjik4/oUJ/I083nGVtiU617SIm9/p2WmXyGkmaecZav76QHe5t9YvOqt0Iq//uSZPWNhFljQAPPGvJBQqhibMU4D8FxAi8EW0jdimK1oZTg5x11q9BxhryoK5tlLSi+xMCWtJmgMEYYeMm6e0Rgpopn08DWVaShbnxJJ43oqyHO7d+cW6q1XUM9rzNqgk0DtuOHC/u+dv/ey+KofvpvS269LdKLdvv+ubXYZGgEEdTAdBMNKsJkyEwrysBsQgDJ0KuTXLmNySoUR0p03GU8EiyRlc68CS821EqREF07UrMylekwUyHpGPUZ2Mjm5eskc+7UsoRyz/znPS0JUhlJS95kmORBzuXLl+b82LuvHPtiQ3qzna2lekq1lqhkrpEs97K5J5FZD56GRT9Cw1Kgs2Ze8BksicydJngEC5QKE7osJMdzKs9088WO61WA4tOJZcjxSxXZ+MTtFam1VVIRp/XY79+xj4xYu7YCSOSoq0tSo0YCBudgKEYuIAKgGyJ1HpdEah7oaP5OrKuOxguo4XzFljR/RRhLBCXcJgi6UylbnTl+46p/sbOxn1/ldDrFoC6UlzWr8/5kRfm+UzJpTY5Fc65Ww14dJTQ1tJyqSv/7kmTzjKQfZsCLzxriP+KYYW0iJhBdqQAPPGuI/YphlbSUmH/L+532vt4PiUWbskFO9VW8NLDEriBSTIVsBAan7/pqPjmQfxByQTtLxqjZQ4dRfeUbOi6zXs6+zb/1qsqQ3UuP/f//6PV8YFCFpVAUGioczx6bsHiYNAIj+hChOloJcuRdhF45vo0lLFCTzOsPp41axY6oLkAxJZWx4lFRGJGlnnhDUzjF2UoYpJ5eNI8OTPGM/eKTLDedKITqsaGqgu/nfI06l1YX1WY/PLUoDg06StlkUK1TUl/I3HQd78Fb0O5e6KpIQ0nrqdwQIg/7IDQs00lbWNEXcVZBhNo7H6FY65Kqc37lBQSjxCSCDKDJVj3ip0Ay+5byzS4CUoXpTWtVJJ4pKKLh1xr1kKpjJITFYSqsQ5+Hb00uaMCSAKfH3wEFWb+vmgMaIAeZuhB9ZGLByQtKFJCrEAWI5ojSia0fUbqqUTOBRvw7RguBR9hWe9gEWJGCd6DqR90m6MhgEFq0k3ECmPfQPCREmEBKquLicW3WEUg0J1NYx0HWuZb/+5Jk74wD1lhBC68aci3hOLkHJgIQTWMALrxpyVeIYMW0rOAKu1xdxG+vDjMzb4wyc8gsWggKIxI2yBIcRpO0/sURGO8WCjpk/HlHNGZO8mghZeqW0NRQuryWgZc+9b2XLWxLc7FjO9Sfm7VpJZDYSyKAIABkBRAKxipf5rExxgwEK6VM1CURB4EIKISJ8qDzXTi/QqlmHNIGYLYdZZA5VNp/RMKNGhgBdRmGUGTCtMKLWuSqaoGNxggxmFJ2Dx4MKXSMmFdNR5Lcijd+g09YOsNCRvJxDwq2YOkTUoONsWPj0A9SRAVsa9HyGCrejufBWBjD9BLfkqxy2xlW+/3K4weh+bYO8sT2BoJJrMeo31GN+47hD5AQiwALxZ3QzTMUwxW9ArXcte5FAQXopSKb63zG92wEL+yrejI98ioAPTSsX5RAKoNNd7I2AzQUBFB4w+sld+LQRTPanQYxAbPrfTVoUS8lRpPpdPHnDiWmWYtNO8UmQIjn336klIPFRuogVaQXtA0d8vO776HkD9eo9DJ3A1P/PV59H6TP70YPLfdx//uSZO4AwyAYQ8ubSJBF4phAbMMoEa1ZAE68ackAiGGFowjg4CU/XtXdoCKW3VlrtnfnwctusWFDCcUed3MGzCzjvnqziwWzc2zWNU8fYtZ/uF49Q801nASmpKvnB1N1Iylo5jP2uDtdxKo1S1aliZuaZYeT4tpcOQ9Tqw4gHCgoOoX08uAhYhIDE85TaA0JQcAXLCG4Lzw+W2ybZn7EYlAm728tIigLTZejgtgmf7kRK6x66bjBoJ02CMO4jKOxT4xj3jliUwcqMxjlfVKZAzMqfOeadzNv1o/arsL09otJKnliaa/r6/AFNkDpF8zrdqEx83J4EOKEC2kWUkFGOY4HOKWY7za+Mo6EIBCBmljQ3KasluK1P3LS7IKJFWiYWUlTmvSWlIkdY4VSxezqCDN5JYqxI3xSxhumQAHACyYeDI6JW42MTIwsAUAgFH2VypMRlIyjJjOatozV0p72w27zqzGUBiwsejAo1Q1tEfEYyCLcvThZESExWtmIeF5FLFNzPk2mmUPbzlYrkTH5yugc3OEVaNnSNnyRTTmdzaJ06v/7kmTxDINtFkIzhnsyS8KoMGzIKA8FJQZOMGnJJQihVbMIoKzMmjOj2bRe5UjLfVTvc2jHtS8MiwSlnAGxSqzEgcI8MVW+Dhh+tD+podMpOiL9jJ1sqAiiEK6cQAZeg65601uVptS5o65lHUOkfaLwzr3bZ5QoMf0qUlbqaidA8ILTBIID0YxzWJhTA4GmromsHetThp5UAZNCLZOhAGk8cFxR15b7niJconN7BpuzxnJXeBvfOpL0x2QnRQjLiuD1vm/x393bm1tjLmRw0z5MIdMenrD86j05f/PNEF5qqkudQ4SkRgqHsr2mcmrcGLsp0pWpd4aEo8qlJEGYDJId2ElTXpQDF0XBBQydOKnSm/TNbObdr0UMGAcVFDR7NDlwFoqht4peIUjhspUTUy9LYpOuYPnGE1CpTUvUdpCKBiXJxBeUJsCTWPES83A8SwlVqPCVQSOkwUOEQ+GhfYYyR/IgL5PECQhoZltbW3rUt3ccwqXtDUDEUquh/3ZNJJsvq5986f97tlPh98+0zL76JymRHSnadKeZNeNZ9T1ue7T/+5Jk8o2D9mhAC68a4kPiqGZpIiYQHaj+DrxtSUKIoMG0nKhmLwmZ/+9nkSEM2x2HcZL45bu3cQOheK/0VHCT9sDL1gENGas66nRB6GOUrKFCjKFaXfkX9kVfKsUCAVb7v/dq8X9Pf7kslert+r9Gjr3E3tipQIKzyoBB8oNRyEqBhAB6okNVDi9qRj8oFI8xuMtH8rIz1Ov4sNla7Wgx10B7iVku8c1OmUZHd0apINr6vJijaEHjHFda0RWfU/QiNkzQdoCiK5vDTVG6dHhBoSNNCRuRUx4pmRaq1BnJMKGPcQiFDJCEEZi0doS5gjSuScBsruTsiR0HIiPdQm0nj4EBLJUneajLGPk8BFwhAntoujZxz9xJm+6sCKNDSj5JNBFDetZpsypmf7BfcU7IhTsER4k2YXO9eSpqh88q1ugislKuvJjUnhZVygEBhQAZgSCRyCiZj8lZgIAiVbxNJe1vYfg9JGRtbvuZDk5JXiMIsXJlJhCNH0W59SBIazCnK+xR40REdXJulmTM1pdQmsVX17FM0hOs6h2FG3urmrji//uSZOcPg39DQIOvGnIxwpiWZGIoEYGM/A68bYknCGEFtJSg7IfW9+5wnQsqlMjGO70jrWRUi7r5lDqZcLqmw5wGx5N7/AqfMB9sRO2qocE5mLkDroluZqAGLu4jc27NTWCFx0qklWT0Oe6kvTdmr7krUzP1fr0gDmU3tddrTXFb0fGG1OuStp0hRLb4iCsEYAEp07YHJT8TDZClx2NIKKTqjUAw2fXEertYYW2K7nVroUQKefqa+AEfuYvbX+2y0yZcymIItAo8StwyvnedtDFkyHsbIbSatuGONzliREOab18w2QNnCFDdNjWU4m9fd6PMdQvrXmOEJl6XhGqv10CWfrzr/HXGBx2Kgc1VTDPSn39N/doN9ZZLivv2bNWesec0jKO3vyvQ72Sj+5T302I0blLpVRADIcB5hoWxkHRplEJ5haErlNRWIsKmEyWYg5yJdIXaAEkRhEY4yNXcBKgUDTprEbAiBMTxrLrDzKbvG70iX5VXFLrDzEzUdJQ/uZX1kZ2g2vuXN6irm2PrnqNeoaZS6Qqkmueae+6vjWUgzv/7kmTqDIPpXsADphwyQIIoQGzCKg6VIQIuMGuI1Yph4aGImOHbWFuFHSsKr9/FXQ76gdq1uORJHm5hkAuQiAlCcoCLtfazcpJdN5XZ7P94PsTtd1OCSYE8qh6YXbjmUY+9u/sVS8lSYRM3UOk3MW0WkpgVnZkmcbrpcsWvUwJJP0kLd6VNAAQIAQAQABpZI1MY4S5hBBJ6qRDAGvQwiHRomgkEKVODHTCYHX026QpmVgVcAwBSI2VOah5gDkAqYgMOUO48xecQeGRxeBygpEhpBR1JqoQvQGrQbGw9kPGZEWLMmUk1MhE6DNCwDLjRFlmiJwvGSabXQRlAbYyh4cA5ZEyZMTxNGRsTPWqy0xzyUHAQwiozZGkkQQxNSkovHZig+gpaa1WIsRAi5IkHMCXIoakQIeipJJMumLF4yeyddFVddayuT5YIITBdIuUS2RQvE4RcnSfMUTUyUkuihU6loJ1f///nCuRRH///9FFjIQCgl1GpUilI9YxSpv3ni7EE+muymlnViPHSRp7QiA/SXa8muEGPBJRWlisHCQiT0of/+5Jk9QAEJWQ/hXUAAkliGDCtiAAdUhEK2ckAAlo6oIc0sAAjTd2VuJii0tjd9ons3NT5oeNPmp1D/fVJrJ2fUY6Ns06mS71Ltip9VxyKuLnqP4VX3Ne6msafo8x7JefZzX37ZprGqMtelDmtv6Um5as469p5R0R8////Ebf///////9YLf/ii0xBTUVEjdE1FxOmIfxBiFPCVD1FydqVDUNZbCoIgiS0RCoVYRCoVItVISXVUKFnJIkQSBoOlQWgq6VOwaeDQdKgqVBU6IjwNA0sFR4KnREHCwNRL/1B2VOiUNKBpQNHip0SgrBqDT53//BXYCBWAkAYdrkkSTF1kxMT3mly60DAQoeCp0FQVLA0oGjxU6VO//+Ij0FYKuUqTEFNRTMuMTAwqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//uSZIqP8z0WsAc9IAArgWWx5gwAAAABpAAAACAAADSAAAAEqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqg==";

  var logger20 = new Logger2("ResponseNotification");
  var SAMPLE_VOLUME = 0.5;
  var CLAIM_KEY2 = "BloomNoticeClaim";
  var CLAIM_TTL_MS = 3e4;
  var settings18 = definePluginSettings({
    sound: { type: "boolean" /* BOOLEAN */, description: "Play a sound when a reply finishes.", default: true },
    soundUrl: { type: "string" /* STRING */, description: "Custom sound URL. Leave empty for the default done chime.", default: "", placeholder: "https://…/sound.mp3" },
    preview: { type: "component" /* COMPONENT */, render: (host2) => {
      host2.append(button("Preview", playSound));
      return () => host2.replaceChildren();
    } },
    browserNotification: { type: "boolean" /* BOOLEAN */, description: "Show a browser notification when a reply finishes.", default: true },
    onlyWhenHidden: { type: "boolean" /* BOOLEAN */, description: "Only notify when this tab is in the background.", default: true }
  });
  var audio = null;
  var buffers = /* @__PURE__ */ new Map();
  var unsubscribers10 = [];
  var controller7;
  var dataBytes = (url) => Uint8Array.from(atob(url.slice(url.indexOf(",") + 1)), (char) => char.charCodeAt(0)).buffer;
  function loadBuffer(ctx, url) {
    let buffer = buffers.get(url);
    if (!buffer) {
      buffer = (url.startsWith("data:") ? Promise.resolve(dataBytes(url)) : download(url)).then((data) => ctx.decodeAudioData(data));
      buffer.catch(() => buffers.delete(url));
      buffers.set(url, buffer);
    }
    return buffer;
  }
  async function play(url) {
    audio ??= new AudioContext();
    const ctx = audio;
    if (ctx.state === "suspended") void ctx.resume();
    const source = ctx.createBufferSource();
    const gain = ctx.createGain();
    source.buffer = await loadBuffer(ctx, url);
    gain.gain.value = SAMPLE_VOLUME;
    source.connect(gain).connect(ctx.destination);
    source.start();
  }
  function playSound() {
    const url = settings18.store.soundUrl.trim();
    play(url || DEFAULT_CHIME).catch((e3) => {
      logger20.warn("Sound failed", e3);
      if (url) play(DEFAULT_CHIME).catch((error) => logger20.warn("Default chime failed", error));
    });
  }
  function notify(title) {
    const text = `${title ?? "ChatGPT"} finished answering.`;
    if (typeof GM_notification === "function") {
      GM_notification({ title: "Bloom++", text, silent: true, onclick: () => focus() });
      return;
    }
    if (typeof Notification === "undefined" || Notification.permission !== "granted") return;
    const notification = new Notification("Bloom++", { body: text, silent: true });
    notification.onclick = () => {
      focus();
      notification.close();
    };
  }
  function claim(id) {
    const last3 = parseJson(readStored(CLAIM_KEY2) ?? "");
    if (id && isRecord(last3) && last3.id === id && Date.now() - Number(last3.at) < CLAIM_TTL_MS) return false;
    writeStored(CLAIM_KEY2, { id, at: Date.now() });
    return true;
  }
  function finished(conversationId) {
    if (settings18.store.onlyWhenHidden && !document.hidden) return;
    if (!claim(conversationId)) return;
    if (settings18.store.sound) playSound();
    if (settings18.store.browserNotification) notify(conversationTitle3(conversationId));
  }
  function requestPermissionOnce() {
    if (typeof GM_notification === "function" || typeof Notification === "undefined" || Notification.permission !== "default") return;
    controller7 = new AbortController();
    document.addEventListener("pointerdown", () => void Notification.requestPermission(), { once: true, signal: controller7.signal });
  }
  var responseNotification_default = definePlugin({
    name: "ResponseNotification",
    description: "Play a sound and show a notification when ChatGPT finishes a reply, including chats you left while they were answering.",
    authors: ["Bloom contributors"],
    tags: ["chat"],
    icon: "bell",
    enabledByDefault: true,
    settings: settings18,
    start() {
      requestPermissionOnce();
      unsubscribers10 = [
        generation3.on("fall", ({ conversationId, outcome: outcome3 }) => outcome3 === "done" && finished(conversationId)),
        generation3.on("background", ({ conversationId }) => finished(conversationId))
      ];
    },
    stop() {
      for (const unsubscribe of unsubscribers10) unsubscribe();
      controller7?.abort();
    }
  });

  var styles_css_default9 = '/*\n * Bloom++, a modification for chatgpt.com\n * Copyright (c) 2026 Bloom contributors\n * SPDX-License-Identifier: GPL-3.0-or-later\n */\n\n.bloom-entry-wrap {\n    padding-inline: var(--padding-row-x, 0.5rem);\n}\n\n.bloom-entry-expanded {\n    padding-top: 0.5rem;\n}\n\n.bloom-entry-rail {\n    position: relative;\n    z-index: 1;\n    display: flex;\n    justify-content: center;\n    padding-block: 0.25rem;\n    pointer-events: auto;\n}\n\n.bloom-entry-expanded.bloom-entry-hover:not(:hover > *),\n.bloom-entry-hover:not(.bloom-entry-expanded, :hover, :has(~ :hover)) {\n    display: none;\n    transition: display 0s 0.2s allow-discrete;\n}\n\n.bloom-entry-button {\n    display: flex;\n    align-items: center;\n    gap: 0.5rem;\n    width: 100%;\n    min-height: 2.25rem;\n    padding: 0 0.5rem;\n    border-radius: 0.625rem;\n    color: var(--bloom-fg);\n    font-size: 0.875rem;\n    text-align: start;\n}\n\n.bloom-entry-button:hover {\n    background-color: var(--bloom-hover);\n}\n\n.bloom-entry-button .bloom-icon {\n    width: 1.25rem;\n    height: 1.25rem;\n}\n\n.bloom-entry-rail .bloom-entry-button {\n    justify-content: center;\n    width: 2.25rem;\n    padding: 0;\n    color: var(--bloom-fg-3);\n}\n\n.bloom-entry-rail:not(.bloom-entry-hover) .bloom-entry-button {\n    position: relative;\n    border-radius: var(--radius-md, 0.5rem);\n    background-color: transparent;\n    transition: opacity 0.15s, color 0.15s;\n}\n\n.bloom-entry-rail:not(.bloom-entry-hover) .bloom-entry-button::before {\n    content: "";\n    position: absolute;\n    inset: 0;\n    border-radius: inherit;\n    background-color: var(--bloom-hover);\n    opacity: 0;\n    transition: opacity 0.15s, background-color 0.15s, transform 0.15s, box-shadow 0.15s, border-color 0.15s;\n    pointer-events: none;\n}\n\n.bloom-entry-rail:not(.bloom-entry-hover) .bloom-entry-button:hover {\n    color: var(--color-text-emphasis, var(--bloom-fg));\n    background-color: transparent;\n}\n\n.bloom-entry-rail:not(.bloom-entry-hover) .bloom-entry-button:hover::before {\n    opacity: 1;\n}\n\n:has(> .bloom-entry-hover) {\n    anchor-scope: --bloom-account;\n}\n\n:has(> .bloom-entry-hover):has(button[aria-haspopup="menu"][aria-expanded="true"]) > .bloom-entry-hover {\n    display: none;\n}\n\n:has(> .bloom-entry-hover) :is([data-bloom-profile]:is(button), :has(> [data-bloom-profile]) > button[aria-haspopup="menu"]) {\n    anchor-name: --bloom-account;\n}\n\n.bloom-entry-hover {\n    position: absolute;\n    position-anchor: --bloom-account;\n    inset: auto anchor(right) anchor(top) anchor(left);\n    z-index: var(--bloom-z-chrome);\n    display: block;\n    padding: 0;\n    pointer-events: none;\n}\n\n.bloom-entry-hover:is(:hover, :has(~ :hover)) {\n    pointer-events: auto;\n}\n\n.bloom-entry-rail.bloom-entry-hover {\n    --bloom-entry-x: 0.5;\n}\n\n.bloom-entry-hover .bloom-entry-button {\n    position: relative;\n    left: calc(var(--bloom-entry-x) * 100%);\n    width: max-content;\n    min-width: 2.25rem;\n    background-color: var(--bloom-surface);\n    box-shadow: 0 0 0 1px var(--bloom-border-light), 0 0.25rem 0.75rem #0000001a;\n    transform: translateX(calc(var(--bloom-entry-x) * -100%));\n    pointer-events: auto;\n    touch-action: none;\n}\n\n.bloom-entry-hover .bloom-entry-button::after {\n    content: "";\n    position: absolute;\n    inset-inline: 0;\n    top: 100%;\n    height: 0.35rem;\n}\n\n.bloom-entry-hover .bloom-entry-button:hover {\n    background-image: linear-gradient(var(--bloom-hover), var(--bloom-hover));\n}\n\n.bloom-entry-menu-item {\n    display: flex;\n    align-items: center;\n    gap: 0.625rem;\n    min-height: 2.25rem;\n    margin: 0.25rem;\n    padding: 0 0.625rem;\n    border-radius: 0.5rem;\n    cursor: pointer;\n}\n\n.bloom-entry-menu-item:hover,\n.bloom-entry-menu-item:focus {\n    outline: none;\n    background-color: var(--bloom-hover);\n}\n\n.bloom-entry-menu-chevron {\n    display: flex;\n    margin-inline-start: auto;\n    color: var(--bloom-fg-3);\n    transform: rotate(-90deg);\n}\n\n.bloom-entry-flyout,\n.bloom-root[popover].bloom-entry-flyout {\n    position: fixed;\n    z-index: var(--bloom-z-overlay);\n    display: flex;\n    flex-direction: column;\n    width: max-content;\n    min-width: 11rem;\n    max-width: 16rem;\n    max-height: calc(100vh - 1rem);\n    padding: 0.25rem;\n    overflow-y: auto;\n    border: 1px solid var(--bloom-border-light);\n    border-radius: 1rem;\n    background: var(--bloom-surface);\n    box-shadow: var(--bloom-shadow);\n    pointer-events: auto;\n    contain: content;\n    animation: bloom-fade-in 0.1s ease-out;\n}\n\n.bloom-entry-flyout-item {\n    display: flex;\n    align-items: center;\n    gap: 0.625rem;\n    min-height: 2.25rem;\n    padding: 0 0.625rem;\n    border-radius: 0.5rem;\n    font-size: 0.875rem;\n    cursor: pointer;\n}\n\n.bloom-entry-flyout-item:hover {\n    background-color: var(--bloom-hover);\n}\n\n.bloom-entry-flyout-item svg {\n    flex: none;\n    width: 1.125rem;\n    height: 1.125rem;\n}\n\n.bloom-entry-flyout-break {\n    margin: 0.25rem 0.5rem;\n    border-top: 1px solid var(--bloom-border-light);\n}\n\n.bloom-entry-menu-pick {\n    display: flex;\n    align-items: center;\n    gap: 0.625rem;\n    padding: 0.25rem 0;\n}\n\n.bloom-entry-menu-pick svg {\n    flex: none;\n    width: 1.125rem;\n    height: 1.125rem;\n    color: var(--bloom-fg-2);\n}\n\n.bloom-entry-menu-pick > span {\n    flex: 1;\n    min-width: 0;\n}\n\n.bloom-root.bloom-settings-backdrop,\n.bloom-root[popover].bloom-settings-backdrop {\n    position: fixed;\n    inset: 0;\n    z-index: var(--bloom-z-overlay);\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    padding: 1rem;\n    background: #0006;\n    pointer-events: auto;\n    contain: content;\n    animation: bloom-fade-in 0.15s ease-out;\n}\n\n.bloom-settings-modal {\n    position: relative;\n    display: flex;\n    flex-direction: column;\n    gap: 0.75rem;\n    width: min(56rem, 100%);\n    height: min(44rem, 100%);\n    padding: 1.25rem 1.25rem 0;\n    border-radius: 1.25rem;\n    background: var(--bloom-surface);\n    box-shadow: var(--bloom-shadow);\n    overflow: hidden;\n}\n\n.bloom-settings-header {\n    display: flex;\n    align-items: center;\n    gap: 0.5rem;\n    min-width: 0;\n}\n\n.bloom-settings-logo .bloom-icon {\n    width: 1.5rem;\n    height: 1.5rem;\n}\n\n.bloom-settings-title {\n    font-size: 1.125rem;\n    font-weight: 600;\n}\n\n.bloom-settings-hint {\n    color: var(--bloom-fg-3);\n    cursor: help;\n}\n\n.bloom-settings-logo,\n.bloom-settings-title,\n.bloom-settings-hint,\n.bloom-settings-version,\n.bloom-settings-header > .bloom-icon-button {\n    flex-shrink: 0;\n}\n\n.bloom-settings-version {\n    margin-inline-start: auto;\n    color: var(--bloom-fg-3);\n    font-size: 0.75rem;\n}\n\n.bloom-settings-tabs {\n    display: flex;\n    gap: 1rem;\n    border-bottom: 1px solid var(--bloom-border-light);\n    overflow-x: auto;\n}\n\n.bloom-settings-tab {\n    padding: 0.375rem 0.125rem;\n    border-bottom: 2px solid transparent;\n    color: var(--bloom-fg-2);\n    font-weight: 500;\n    white-space: nowrap;\n}\n\n.bloom-settings-tab:hover {\n    color: var(--bloom-fg);\n}\n\n.bloom-settings-tab[aria-selected="true"] {\n    border-bottom-color: var(--bloom-fg);\n    color: var(--bloom-fg);\n}\n\n.bloom-settings-toolbar {\n    display: flex;\n    gap: 0.5rem;\n}\n\n.bloom-settings-toolbar .bloom-select {\n    width: 8rem;\n}\n\n.bloom-settings-search {\n    position: relative;\n    flex: 1;\n    color: var(--bloom-fg-3);\n}\n\n.bloom-settings-search .bloom-icon {\n    position: absolute;\n    top: 50%;\n    left: 0.75rem;\n    transform: translateY(-50%);\n}\n\n.bloom-settings-search .bloom-input {\n    padding-left: 2.25rem;\n    color: var(--bloom-fg);\n}\n\n.bloom-settings-grid {\n    display: grid;\n    grid-template-columns: repeat(auto-fill, minmax(15rem, 1fr));\n    align-content: start;\n    gap: 0.75rem;\n    flex: 1;\n    min-height: 0;\n    margin-inline-end: -1.25rem;\n    padding-inline-end: 1.25rem;\n    padding-block-end: 1.25rem;\n    overflow: hidden auto;\n    scrollbar-gutter: auto;\n}\n\n.bloom-settings-card {\n    display: flex;\n    flex-direction: column;\n    gap: 0.375rem;\n    padding: 0.875rem;\n    border: 1px solid var(--bloom-border-light);\n    border-radius: 0.875rem;\n    background: var(--bloom-card);\n}\n\n.bloom-settings-card-off .bloom-settings-card-icon,\n.bloom-settings-card-off .bloom-settings-card-name {\n    opacity: 0.6;\n}\n\n.bloom-settings-card-required {\n    opacity: 0.4;\n}\n\n.bloom-settings-required-break {\n    grid-column: 1 / -1;\n    height: 1px;\n    margin-block: 0.25rem;\n    background: var(--bloom-border);\n}\n\n.bloom-settings-required-mark {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    width: 1.75rem;\n    height: 1.75rem;\n    color: var(--bloom-fg-3);\n}\n\n.bloom-settings-card-top {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n}\n\n.bloom-settings-card-icon {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    width: 2.25rem;\n    height: 2.25rem;\n    border-radius: 0.625rem;\n    background: var(--bloom-hover);\n}\n\n.bloom-settings-card-icon .bloom-icon {\n    width: 1.125rem;\n    height: 1.125rem;\n}\n\n.bloom-settings-card-actions {\n    display: flex;\n    align-items: center;\n    gap: 0.125rem;\n}\n\n.bloom-settings-card-actions .bloom-switch {\n    margin-inline-start: 0.375rem;\n}\n\n.bloom-settings-card-name {\n    font-weight: 600;\n}\n\n.bloom-settings-card-desc {\n    display: -webkit-box;\n    overflow: hidden;\n    color: var(--bloom-fg-2);\n    font-size: 0.8125rem;\n    -webkit-box-orient: vertical;\n    -webkit-line-clamp: 2;\n}\n\n.bloom-settings-new-badge {\n    margin-left: 0.375rem;\n    padding: 0.0625rem 0.375rem;\n    border-radius: 999px;\n    background: var(--bloom-accent);\n    color: #fff;\n    font-size: 0.6875rem;\n    font-weight: 600;\n    vertical-align: 0.0625rem;\n}\n\n.bloom-settings-card-issue {\n    display: flex;\n    align-items: center;\n    gap: 0.375rem;\n    color: #d97706;\n    font-size: 0.75rem;\n}\n\n.bloom-settings-card-issue .bloom-icon {\n    width: 0.875rem;\n    height: 0.875rem;\n}\n\n.bloom-settings-card-footer {\n    margin-top: auto;\n    padding-top: 0.5rem;\n    border-top: 1px solid var(--bloom-border-light);\n    color: var(--bloom-fg-3);\n    font-size: 0.75rem;\n}\n\n.bloom-settings-popup-authors {\n    margin-top: auto;\n    color: var(--bloom-fg-3);\n    font-size: 0.75rem;\n}\n\n.bloom-settings-empty {\n    grid-column: 1 / -1;\n    padding: 3rem 1rem;\n    color: var(--bloom-fg-2);\n    text-align: center;\n}\n\n.bloom-settings-popup-backdrop {\n    position: absolute;\n    inset: 0;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    padding: 1rem;\n    background: #0000004d;\n}\n\n.bloom-settings-popup {\n    display: flex;\n    flex-direction: column;\n    gap: 0.75rem;\n    width: min(32rem, 100%);\n    max-height: 100%;\n    padding: 1.25rem;\n    border-radius: 1rem;\n    background: var(--bloom-surface);\n    box-shadow: var(--bloom-shadow);\n    overflow-y: auto;\n    scrollbar-gutter: auto;\n    animation: bloom-fade-in 0.15s ease-out;\n}\n\n.bloom-settings-popup-header {\n    display: flex;\n    align-items: center;\n    gap: 0.75rem;\n}\n\n.bloom-settings-popup-title {\n    flex: 1;\n}\n\n.bloom-settings-popup-desc {\n    color: var(--bloom-fg-2);\n}\n\n.bloom-settings-fields {\n    display: flex;\n    flex-direction: column;\n    gap: 1rem;\n}\n\n.bloom-settings-field {\n    display: flex;\n    gap: 0.5rem;\n}\n\n.bloom-settings-field-inline {\n    align-items: center;\n    justify-content: space-between;\n    gap: 1rem;\n}\n\n.bloom-settings-field-stacked {\n    flex-direction: column;\n}\n\n.bloom-settings-field-label {\n    font-weight: 500;\n}\n\n.bloom-settings-field-desc {\n    color: var(--bloom-fg-2);\n    font-size: 0.8125rem;\n}\n\n.bloom-settings-popup-footer {\n    display: flex;\n    justify-content: flex-end;\n    padding-top: 0.5rem;\n    border-top: 1px solid var(--bloom-border-light);\n}\n\n.bloom-settings-nav {\n    display: flex;\n    gap: 0.25rem;\n    min-width: 0;\n    margin-inline-start: 2rem;\n    padding: 0.1875rem;\n    overflow-x: auto;\n    border-radius: 0.75rem;\n    background: var(--bloom-surface-2);\n}\n\n.bloom-settings-nav-item {\n    padding: 0.3125rem 0.875rem;\n    border-radius: 0.5625rem;\n    color: var(--bloom-fg-2);\n    font-weight: 500;\n    white-space: nowrap;\n}\n\n.bloom-settings-nav-item:hover {\n    color: var(--bloom-fg);\n}\n\n.bloom-settings-nav-item[aria-selected="true"] {\n    background: var(--bloom-surface);\n    box-shadow: 0 1px 2px #0000001f;\n    color: var(--bloom-fg);\n}\n\n.bloom-settings-body {\n    display: flex;\n    flex: 1;\n    flex-direction: column;\n    gap: 0.375rem;\n    min-height: 0;\n}\n\n.bloom-settings-section {\n    display: flex;\n    flex: 1;\n    flex-direction: column;\n    gap: 0.75rem;\n    min-height: 0;\n    margin-inline-end: -1.25rem;\n    padding-inline-end: 1.25rem;\n    padding-block-end: 1.25rem;\n    overflow: hidden auto;\n    scrollbar-gutter: auto;\n}\n\n.bloom-settings-section-block {\n    display: flex;\n    flex-direction: column;\n    gap: 0.5rem;\n}\n\n.bloom-settings-section-header {\n    display: flex;\n    flex-direction: column;\n    gap: 0.125rem;\n}\n\n.bloom-settings-section-row {\n    display: flex;\n    gap: 0.5rem;\n}\n\n.bloom-settings-section-error:empty {\n    display: none;\n}\n\n.bloom-settings-section-error {\n    color: var(--bloom-danger);\n    font-size: 0.8125rem;\n}\n\n.bloom-settings-css {\n    flex: 1;\n    min-height: 14rem;\n    scrollbar-gutter: auto;\n    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;\n    font-size: 0.8125rem;\n    line-height: 1.5;\n    resize: vertical;\n    tab-size: 4;\n}\n\n.bloom-settings-css:disabled {\n    opacity: 0.6;\n}\n\n.bloom-settings-themes {\n    display: flex;\n    flex-direction: column;\n    gap: 0.5rem;\n}\n\n.bloom-settings-theme {\n    display: flex;\n    align-items: center;\n    gap: 0.5rem;\n    padding: 0.625rem 0.75rem;\n    border: 1px solid var(--bloom-border-light);\n    border-radius: 0.75rem;\n    background: var(--bloom-card);\n}\n\n.bloom-settings-theme-text {\n    flex: 1;\n    min-width: 0;\n}\n';

  var cl12 = classNameFactory("bloom-entry-");
  var HOST_TIP = "data-bloom-host-tip";
  var DRAG_PX = 4;
  var POSITION_VAR = "--bloom-entry-x";
  var RIGHT = 1;
  var FLYOUT_GAP_PX = 4;
  var FLYOUT_EDGE_PX = 8;
  var FLYOUT_CLOSE_MS = 150;
  var settings19 = definePluginSettings({
    showSidebarEntry: {
      type: "boolean" /* BOOLEAN */,
      description: "Always show the Bloom++ button above the account row in the sidebar.",
      default: ENTRY_DEFAULTS.showSidebarEntry
    },
    showSidebarEntryOnHover: {
      type: "boolean" /* BOOLEAN */,
      description: "Show the Bloom++ button while the pointer is over the account row in the sidebar.",
      default: ENTRY_DEFAULTS.showSidebarEntryOnHover
    },
    showAccountMenuEntry: {
      type: "boolean" /* BOOLEAN */,
      description: "Show Bloom++ at the top of the account menu.",
      default: ENTRY_DEFAULTS.showAccountMenuEntry
    },
    resetEntryPosition: {
      type: "component" /* COMPONENT */,
      description: "Drag the hover button sideways to move it. Reset puts it back on the right.",
      render: (host2) => {
        host2.append(button("Reset position", () => {
          settings19.store.entryPosition = RIGHT;
        }));
        return () => host2.replaceChildren();
      }
    },
    showBloomMenu: {
      type: "boolean" /* BOOLEAN */,
      description: "Hovering the Bloom++ row in the account menu opens a menu with Plugins, Themes, Quick CSS and plugin settings.",
      default: true
    },
    menuPlugins: {
      type: "component" /* COMPONENT */,
      description: "Plugins listed in that menu.",
      render: (host2) => {
        host2.append(...listedPlugins().map((plugin) => h4(
          "div",
          { class: cl12("menu-pick") },
          icon(plugin.icon),
          h4("span", { class: "bloom-truncate", text: plugin.name }),
          switchControl(inMenu(plugin), (shown4) => {
            settings19.store.menuPicks = { ...settings19.store.menuPicks, [plugin.name]: shown4 };
          }, `List ${plugin.name} in the menu`)
        )));
        return () => host2.replaceChildren();
      }
    },
    entryPosition: { type: "custom" /* CUSTOM */, default: RIGHT },
    menuPicks: { type: "custom" /* CUSTOM */, default: {} }
  });
  var entries3 = /* @__PURE__ */ new Map();
  var flyout = null;
  var flyoutTimer;
  var listedPlugins = () => [...plugins.values()].filter((plugin) => !plugin.hidden).toSorted((a3, b3) => a3.name.localeCompare(b3.name));
  var inMenu = (plugin) => settings19.store.menuPicks[plugin.name] ?? hasVisibleSettings(plugin);
  var menuRegistered = false;
  var unsubscribers11 = [];
  function drag(event, wrap2, onMove) {
    const trigger = event.currentTarget;
    const travel = wrap2.clientWidth - trigger.offsetWidth;
    if (event.button !== 0 || travel <= 0 || !wrap2.classList.contains(cl12("hover"))) return;
    const start = settings19.store.entryPosition;
    let position2 = start;
    let moved = false;
    const controller9 = new AbortController();
    trigger.setPointerCapture(event.pointerId);
    trigger.addEventListener("pointermove", (move) => {
      if (!moved && Math.abs(move.clientX - event.clientX) < DRAG_PX) return;
      moved = true;
      onMove();
      position2 = clamp(start + (move.clientX - event.clientX) / travel, 0, RIGHT);
      wrap2.style.setProperty(POSITION_VAR, String(position2));
    }, { signal: controller9.signal });
    const finish = () => {
      controller9.abort();
      if (!moved) return;
      settings19.store.entryPosition = position2;
      wrap2.style.removeProperty(POSITION_VAR);
    };
    trigger.addEventListener("pointerup", finish, { signal: controller9.signal });
    trigger.addEventListener("lostpointercapture", finish, { signal: controller9.signal });
  }
  function entry(kind) {
    let dragged = false;
    const trigger = h4("button", {
      class: cl12("button"),
      attrs: {
        "type": "button",
        "aria-label": "Bloom++ settings",
        ...kind === "rail" ? { [TIP]: "Bloom++", [TIP_SIDE]: "right" } : {}
      },
      on: {
        click: (event) => {
          event.preventDefault();
          event.stopPropagation();
          if (!dragged) togglePanel();
          dragged = false;
        },
        pointerdown: (event) => {
          dragged = false;
          if (kind !== "rail") drag(event, wrap2, () => {
            dragged = true;
          });
        }
      }
    }, icon("bloom"), kind !== "rail" && h4("span", { class: cl12("label"), text: "Bloom++" }));
    const wrap2 = h4("div", { class: `bloom-root ${cl12("wrap")} ${cl12(kind)}`, attrs: { "data-bloom": "entry" } }, trigger);
    return wrap2;
  }
  function closeFlyout() {
    clearTimeout(flyoutTimer);
    flyout?.remove();
    flyout = null;
  }
  function leaveFlyout() {
    clearTimeout(flyoutTimer);
    flyoutTimer = setTimeout(closeFlyout, FLYOUT_CLOSE_MS);
  }
  var dismissMenu = (menu) => menu.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  function openFlyout(item, menu) {
    clearTimeout(flyoutTimer);
    if (flyout?.isConnected || !settings19.store.showBloomMenu) return;
    const row3 = (label, name, run) => h4("div", {
      class: cl12("flyout-item"),
      attrs: { role: "menuitem" },
      on: {
        pointerdown: (event) => {
          if (event.button !== 0) return;
          event.preventDefault();
          event.stopPropagation();
          closeFlyout();
          dismissMenu(menu);
          run();
        }
      }
    }, icon(name), h4("span", { class: "bloom-truncate", text: label }));
    const picked = listedPlugins().filter(inMenu);
    flyout = h4(
      "div",
      { class: `bloom-root ${cl12("flyout")}`, attrs: { "data-bloom": "menu-flyout", "role": "menu", "aria-label": "Bloom++" }, on: { pointerenter: () => clearTimeout(flyoutTimer), pointerleave: leaveFlyout } },
      row3("Plugins", "bloom", () => openPanel("plugins")),
      row3("Themes", "spark", () => openPanel("themes")),
      row3("Quick CSS", "edit", () => openPanel("css")),
      picked.length > 0 && h4("div", { class: cl12("flyout-break"), attrs: { role: "separator" } }),
      ...picked.map((plugin) => row3(plugin.name, plugin.icon, () => openPanel("plugins", plugin.name)))
    );
    mountOverlay(flyout);
    const box = menu.getBoundingClientRect();
    const { width, height } = flyout.getBoundingClientRect();
    const right = box.right + FLYOUT_GAP_PX;
    flyout.style.left = `${right + width > innerWidth ? box.left - width - FLYOUT_GAP_PX : right}px`;
    flyout.style.top = `${clamp(item.getBoundingClientRect().top, FLYOUT_EDGE_PX, innerHeight - height - FLYOUT_EDGE_PX)}px`;
  }
  function menuEntry(menu) {
    const item = h4("div", {
      class: `bloom-root ${cl12("menu-item")}`,
      attrs: { "role": "menuitem", "tabindex": "-1", "data-bloom": "menu-entry" },
      on: {
        click: (event) => {
          event.preventDefault();
          event.stopPropagation();
          closeFlyout();
          dismissMenu(menu);
          togglePanel();
        },
        pointerenter: () => openFlyout(item, menu),
        pointerleave: leaveFlyout
      }
    }, icon("bloom"), h4("span", { text: "Bloom++" }), settings19.store.showBloomMenu && h4("span", { class: cl12("menu-chevron") }, icon("chevron")));
    const first = menu.querySelector('[role="menuitem"]');
    if (first?.parentElement) first.before(item);
    else menu.prepend(item);
  }
  function railProfileTip(button2) {
    const label = button2.getAttribute("aria-label") ?? "";
    if (/设置/.test(label)) return "设置";
    return "Settings";
  }
  function decorateRailProfileTip() {
    const keep = /* @__PURE__ */ new Set();
    for (const button2 of document.querySelectorAll(`${Sel3.rail} ${Sel3.menuButton}, ${Sel3.oldRail} ${Sel3.menuButton}`)) {
      const label = button2.getAttribute("aria-label") ?? "";
      const profile = button2.hasAttribute("data-bloom-profile") || /open profile menu/i.test(label) || /设置/.test(label);
      if (!profile || (button2.innerText ?? "").trim()) continue;
      button2.setAttribute(TIP, railProfileTip(button2));
      button2.setAttribute(TIP_SIDE, "right");
      button2.setAttribute(HOST_TIP, "profile");
      keep.add(button2);
    }
    for (const stale of document.querySelectorAll(`[${HOST_TIP}="profile"]`)) {
      if (keep.has(stale)) continue;
      stale.removeAttribute(TIP);
      stale.removeAttribute(TIP_SIDE);
      stale.removeAttribute(HOST_TIP);
    }
  }
  function clearHostTips() {
    for (const button2 of document.querySelectorAll(`[${HOST_TIP}]`)) {
      button2.removeAttribute(TIP);
      button2.removeAttribute(TIP_SIDE);
      button2.removeAttribute(HOST_TIP);
    }
  }
  function dropChrome() {
    closeFlyout();
    for (const node of document.querySelectorAll('[data-bloom="entry"], [data-bloom="menu-entry"]')) node.remove();
    entries3.clear();
    clearHostTips();
  }
  function dropMenuEntries() {
    for (const node of document.querySelectorAll('[data-bloom="menu-entry"]')) node.remove();
  }
  function sync2() {
    decorateRailProfileTip();
    const { showSidebarEntry, showSidebarEntryOnHover, showAccountMenuEntry } = settings19.store;
    const mounts = showSidebarEntry || showSidebarEntryOnHover ? sidebarMounts3() : [];
    const keep = new Set(mounts.map((mount3) => mount3.anchor));
    for (const [anchor, node] of entries3) {
      if (anchor.isConnected && keep.has(anchor)) continue;
      node.remove();
      entries3.delete(anchor);
    }
    for (const node of document.querySelectorAll('[data-bloom="entry"]')) {
      if (![...entries3.values()].includes(node)) node.remove();
    }
    for (const mount3 of mounts) {
      const existing = entries3.get(mount3.anchor);
      if (existing?.isConnected || !isHydrated3(mount3.anchor)) continue;
      const node = existing ?? entry(mount3.kind);
      entries3.set(mount3.anchor, node);
      mount3.insert(node);
    }
    for (const node of entries3.values()) node.classList.toggle(cl12("hover"), !showSidebarEntry);
    if (!showAccountMenuEntry) {
      dropMenuEntries();
      return;
    }
    const menu = accountMenu3();
    if (menu && !menu.querySelector('[data-bloom="menu-entry"]')) menuEntry(menu);
    if (!menu) closeFlyout();
  }
  function onSettingsChange(key) {
    if (!ENTRY_KEYS.some(entryOn)) settings19.store[isEntryKey(key ?? "") ? key : "showSidebarEntry"] = true;
    sync2();
  }
  var settings_default = definePlugin({
    name: "Settings",
    description: "Bloom++ settings panel and its entries in the account menu and sidebar.",
    authors: ["Bloom contributors"],
    tags: [],
    icon: "bloom",
    required: true,
    startAt: "Init" /* Init */,
    settings: settings19,
    styles: () => `${styles_css_default9}${isAppHost() ? "[data-app-navigation-rail] [data-bloom=entry]{position:absolute;inset:auto;left:50%;bottom:100%;transform:translateX(-50%);width:max-content;margin:0;padding-block:0.25rem;pointer-events:none;z-index:5;display:flex;justify-content:center}[data-app-navigation-rail]>[data-bloom=entry]{bottom:2.75rem}[data-app-navigation-rail] [data-bloom=entry] .bloom-entry-button{pointer-events:auto}[data-app-navigation-rail]>[data-bloom=entry].bloom-entry-hover:not(:hover, :has(~ :hover)){display:none;transition:display 0s 0.2s allow-discrete}" : ""}.${cl12("hover")}{${POSITION_VAR}:${settings19.store.entryPosition}}`,
    start() {
      adoptEntryDefaults();
      dropChrome();
      unsubscribers11 = [watchBody(sync2), useTooltips(), useIdentityMarks3()];
      if (!menuRegistered && typeof GM_registerMenuCommand === "function") {
        GM_registerMenuCommand("Bloom++ settings", togglePanel);
        menuRegistered = true;
      }
    },
    stop() {
      for (const unsubscribe of unsubscribers11) unsubscribe();
      unsubscribers11 = [];
      dropChrome();
      closePanel();
    },
    onSettingsChange
  });

  var APP_UPDATE = /update available|有可用更新|有更新可用|download (the )?update|install update|restart to (?:update|apply)|reload to (?:update|apply)/i;
  function isOfficialAppUpdateControl(el) {
    const hay = `${el.getAttribute("aria-label") || ""} ${el.getAttribute("title") || ""} ${el.innerText || ""}`;
    return APP_UPDATE.test(hay);
  }

  var APP_SHELL = "#app-shell-sidebar";
  var LEFT_PANEL = "aside.app-shell-left-panel";
  var OLD_SLIDEOVER = "#stage-slideover-sidebar";
  var SCROLL = `:is(${Sel3.sidebarScroll})`;
  var SIDEBAR_PANEL_PARTS = [
    APP_SHELL,
    `${LEFT_PANEL}:not(:has(${APP_SHELL}))`,
    OLD_SLIDEOVER,
    `#app > nav:has(> ${SCROLL})`,
    `#app > ${Sel3.rail}`,
    `body > nav:has(> ${SCROLL})`,
    `body > ${Sel3.rail}`
  ];
  var SIDEBAR_PANEL = SIDEBAR_PANEL_PARTS.join(", ");
  var settings20 = definePluginSettings({
    opacity: {
      type: "slider" /* SLIDER */,
      description: "Opacity of the left sidebar, including the icon rail and conversation list. It returns to full opacity on hover.",
      min: 0,
      max: 100,
      default: 50,
      unit: "%"
    }
  });
  function css4() {
    const { opacity } = settings20.store;
    if (opacity >= 100) return "";
    const fade = SIDEBAR_PANEL_PARTS.map((sel) => `${sel}:not(:hover)`).join(",");
    return `${fade}{opacity:${opacity / 100}!important}`;
  }
  var sidebarOpacity_default = definePlugin({
    name: "SidebarOpacity",
    description: "Fade the left sidebar (icon rail and conversation list). It returns to full opacity on hover.",
    authors: ["Bloom contributors"],
    tags: ["ui"],
    icon: "layout",
    enabledByDefault: true,
    startAt: "Init" /* Init */,
    settings: settings20,
    styles: css4
  });

  var PROFILE = `:is(${Sel3.profile}, ${Sel3.oldProfile}, [data-bloom-profile], button[aria-label="打开个人资料菜单"])`;
  var ROW_ATTR = "data-bloom-identity-row";
  var SLOT2 = `[${ROW_ATTR}="slot"]`;
  var FOOTER = `[${ROW_ATTR}="footer"]`;
  var AVATAR2 = "[data-bloom-profile-avatar]";
  function markIdentityRows(root4 = document) {
    const keep = /* @__PURE__ */ new Set();
    for (const profile of root4.querySelectorAll(PROFILE)) {
      const row3 = pickRow(profile);
      if (!row3) continue;
      const kind = rowKind(row3);
      if (row3.getAttribute(ROW_ATTR) !== kind) row3.setAttribute(ROW_ATTR, kind);
      keep.add(row3);
    }
    for (const stale of root4.querySelectorAll(`[${ROW_ATTR}]`)) {
      if (!keep.has(stale)) stale.removeAttribute(ROW_ATTR);
    }
  }
  function pickRow(profile) {
    const rail = profile.closest(`:is(${Sel3.rail}, ${Sel3.oldRail})`);
    if (rail) {
      let el2 = profile.parentElement;
      while (el2 && el2.parentElement !== rail) el2 = el2.parentElement;
      const slot = el2 ?? (profile instanceof HTMLElement ? profile : null);
      if (!slot) return null;
      const updates = [...slot.querySelectorAll("button, a, [role='button']")].filter(isOfficialAppUpdateControl);
      if (updates.length) {
        let wrap2 = profile instanceof HTMLElement ? profile : null;
        let cur = profile.parentElement;
        while (cur && cur !== slot) {
          if (updates.some((control) => cur.contains(control))) break;
          wrap2 = cur;
          cur = cur.parentElement;
        }
        return wrap2;
      }
      return slot;
    }
    let choice = profile instanceof HTMLElement ? profile : null;
    let el = profile.parentElement;
    while (el) {
      if (isLarge(el)) break;
      choice = el;
      el = el.parentElement;
    }
    return choice;
  }
  function isLarge(el) {
    if (el === document.body || el.id === "root" || el.id === "app") return true;
    if (el.matches(`:is(${SIDEBAR_PANEL}, ${Sel3.rail}, ${Sel3.oldRail}, ${Sel3.conversationSidebar})`)) return true;
    return !!(el.matches(`:is(${Sel3.sidebarScroll})`) || el.querySelector(`:is(${Sel3.sidebarScroll})`));
  }
  function rowKind(row3) {
    return row3.closest(`:is(${Sel3.rail}, ${Sel3.oldRail})`) ? "slot" : "footer";
  }
  var settings21 = definePluginSettings({
    opacity: { type: "slider" /* SLIDER */, description: "Opacity of the account row in the bottom-left of the sidebar. It returns to full opacity on hover.", min: 0, max: 100, default: 50, unit: "%" },
    fadeAvatar: { type: "boolean" /* BOOLEAN */, description: "Fade the avatar too, including a custom one.", default: false }
  });
  function css5() {
    const { opacity, fadeAvatar } = settings21.store;
    if (opacity >= 100) return "";
    const fade = `opacity:${opacity / 100}!important`;
    const slot = `${SLOT2}:not(:hover){${fade}}`;
    if (fadeAvatar) return `${SLOT2}:not(:hover),${FOOTER}:not(:hover){${fade}}`;
    const beside = `${FOOTER}:not(:hover) > :not(${AVATAR2}, :has(${AVATAR2})),${FOOTER}:not(:hover) :has(${AVATAR2}) > :not(${AVATAR2}, :has(${AVATAR2})){${fade}}`;
    return `${slot}${beside}`;
  }
  var release3;
  var sidebarIdentityOpacity_default = definePlugin({
    name: "SidebarIdentityOpacity",
    description: "Fade the account row in the bottom-left of the sidebar, avatar excluded. Hover brings it back to full opacity.",
    authors: ["Bloom contributors"],
    tags: ["ui"],
    icon: "user",
    enabledByDefault: true,
    startAt: "Init" /* Init */,
    settings: settings21,
    styles: css5,
    start() {
      const unmark2 = useIdentityMarks3();
      const unwatch8 = watchBody(() => markIdentityRows());
      release3 = () => {
        unwatch8();
        unmark2();
      };
    },
    stop() {
      release3?.();
      release3 = void 0;
    }
  });

  var styles_css_default10 = '/*\n * Bloom++, a modification for chatgpt.com\n * Copyright (c) 2026 Bloom contributors\n * SPDX-License-Identifier: GPL-3.0-or-later\n */\n\nbutton.bloom-star-chats-star,\nbutton.bloom-star-chats-toggle,\nbutton.bloom-star-chats-jump,\nbutton.bloom-star-chats-unstar {\n    margin: 0;\n    padding: 0;\n    border: 0;\n    background: transparent;\n    color: inherit;\n    font: inherit;\n    cursor: pointer;\n}\n\nbutton.bloom-star-chats-star,\nbutton.bloom-star-chats-toggle {\n    position: relative;\n    display: inline-flex;\n    flex: none;\n    align-items: center;\n    justify-content: center;\n    width: 1.75rem;\n    height: 1.75rem;\n    border-radius: var(--radius-md, 0.5rem);\n    background-color: transparent;\n    color: var(--bloom-fg-3);\n    transition: opacity 0.15s, color 0.15s;\n}\n\nbutton.bloom-star-chats-toggle[data-place="header"] {\n    border-radius: 9999px;\n}\n\nbutton.bloom-star-chats-star::before,\nbutton.bloom-star-chats-toggle::before {\n    content: "";\n    position: absolute;\n    inset: 0;\n    border-radius: inherit;\n    background-color: var(--bloom-hover);\n    opacity: 0;\n    transition: opacity 0.15s, background-color 0.15s, transform 0.15s, box-shadow 0.15s, border-color 0.15s;\n    pointer-events: none;\n}\n\nbutton.bloom-star-chats-star[aria-pressed="true"],\nbutton.bloom-star-chats-toggle.bloom-star-chats-here,\nbutton.bloom-star-chats-unstar {\n    color: #ff7a17;\n}\n\nbutton.bloom-star-chats-star[aria-pressed="true"] .bloom-icon,\nbutton.bloom-star-chats-toggle.bloom-star-chats-here .bloom-icon,\nbutton.bloom-star-chats-unstar .bloom-icon {\n    fill: currentcolor;\n    stroke: none;\n}\n\nbutton.bloom-star-chats-star .bloom-icon,\nbutton.bloom-star-chats-toggle .bloom-icon,\nbutton.bloom-star-chats-unstar .bloom-icon {\n    width: 1rem;\n    height: 1rem;\n}\n\nbutton.bloom-star-chats-star:hover,\nbutton.bloom-star-chats-toggle:hover {\n    background-color: transparent;\n}\n\nbutton.bloom-star-chats-star:hover:not([aria-pressed="true"]),\nbutton.bloom-star-chats-toggle:hover:not(.bloom-star-chats-here) {\n    color: var(--color-text-emphasis, var(--bloom-fg));\n}\n\nbutton.bloom-star-chats-star:hover::before,\nbutton.bloom-star-chats-toggle:hover::before {\n    opacity: 1;\n}\n\nbutton.bloom-star-chats-unstar:hover,\nbutton.bloom-star-chats-jump:hover {\n    background: var(--bloom-hover);\n}\n\n.bloom-star-chats-panel,\n.bloom-root[popover].bloom-star-chats-panel {\n    position: fixed;\n    z-index: var(--bloom-z-float);\n    box-sizing: border-box;\n    display: flex;\n    flex-direction: column;\n    width: min(18rem, 70vw);\n    max-height: min(24rem, 70vh);\n    padding: 0.375rem;\n    border: 1px solid var(--bloom-border);\n    border-radius: 0.75rem;\n    background: var(--bloom-surface);\n    color: var(--bloom-fg);\n    box-shadow: var(--bloom-shadow);\n}\n\n.bloom-star-chats-bridge {\n    position: absolute;\n    inset-inline: 0;\n    height: 0.5rem;\n}\n\n.bloom-star-chats-panel[data-place="below"] .bloom-star-chats-bridge {\n    bottom: 100%;\n}\n\n.bloom-star-chats-panel[data-place="above"] .bloom-star-chats-bridge {\n    top: 100%;\n}\n\n.bloom-star-chats-body {\n    display: flex;\n    flex: 1;\n    flex-direction: column;\n    min-height: 0;\n    overflow: auto;\n}\n\n.bloom-star-chats-head,\n.bloom-star-chats-empty {\n    padding: 0.3rem 0.5rem;\n    color: var(--bloom-fg-3);\n    font-size: 0.75rem;\n}\n\n.bloom-star-chats-row {\n    display: flex;\n    align-items: center;\n    gap: 0.25rem;\n    border-radius: 0.5rem;\n}\n\n.bloom-star-chats-row:hover {\n    background: var(--bloom-hover);\n}\n\nbutton.bloom-star-chats-jump {\n    display: flex;\n    flex: 1;\n    align-items: center;\n    gap: 0.375rem;\n    min-width: 0;\n    padding: 0.3rem 0.25rem 0.3rem 0.5rem;\n    text-align: start;\n}\n\n.bloom-star-chats-role {\n    flex: none;\n    color: var(--bloom-fg-3);\n    font-size: 0.6875rem;\n}\n\n.bloom-star-chats-snip {\n    overflow: hidden;\n    min-width: 0;\n    font-size: 0.8125rem;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n}\n\nbutton.bloom-star-chats-unstar {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    width: 1.5rem;\n    height: 1.5rem;\n    margin-inline-end: 0.15rem;\n    border-radius: 0.375rem;\n}\n\n.bloom-star-chats-flash {\n    outline: 2px solid #ff7a17;\n    outline-offset: 2px;\n}\n\n[data-bloom="navigator"] .bloom-nav-tick.bloom-star-chats-mark {\n    background: #ff7a17;\n}\n\n[data-bloom="navigator"] .bloom-nav-row.bloom-star-chats-mark::after {\n    content: "";\n    flex: none;\n    width: 0.4rem;\n    height: 0.4rem;\n    margin-inline-start: auto;\n    border-radius: 999px;\n    background: #ff7a17;\n}\n';

  var cl13 = classNameFactory("bloom-star-chats");
  var MAX2 = 80;
  var SNIPPET = 60;
  var FLASH_MS2 = 1200;
  var HOVER_OPEN_MS = 120;
  var settings22 = definePluginSettings({
    replaceReadAloud: {
      type: "boolean" /* BOOLEAN */,
      description: "Put the star where the reply's Read aloud button is, and hide that button.",
      default: true
    },
    messages: { type: "custom" /* CUSTOM */, default: [] }
  });
  var READ_HIDE = `:is(${Sel3.turnActions}) ${Sel3.readAloud}`;
  var unwatch7;
  var painting2 = false;
  var listOpen = false;
  var hoverOpen = false;
  var hoverTimer = 0;
  var panel2 = null;
  var panelKey = "";
  var toggleBtn = null;
  var outside;
  var intent;
  function messages() {
    const value = settings22.store.messages;
    if (!Array.isArray(value)) return [];
    return value.filter((item) => isRecord(item) && typeof item.conversationId === "string" && typeof item.messageId === "string" && (item.role === "user" || item.role === "assistant") && typeof item.snippet === "string" && typeof item.starredAt === "number");
  }
  var bareConversationId4 = (value) => value.replace(/^local:/, "").split(":").at(-1) ?? value;
  function sameConversation2(a3, b3) {
    if (a3 === b3) return true;
    return a3.endsWith(b3) || b3.endsWith(a3.replace(/^local:/, "")) || bareConversationId4(a3) === bareConversationId4(b3);
  }
  function mine() {
    const id = currentConversationId3();
    if (!id) return [];
    return messages().filter((item) => sameConversation2(item.conversationId, id));
  }
  function hasStar(conversationId, messageId) {
    return messages().some((item) => sameConversation2(item.conversationId, conversationId) && item.messageId === messageId);
  }
  function toggleStar(item) {
    const current5 = messages();
    const on2 = current5.some((star) => sameConversation2(star.conversationId, item.conversationId) && star.messageId === item.messageId);
    settings22.store.messages = on2 ? current5.filter((star) => !(sameConversation2(star.conversationId, item.conversationId) && star.messageId === item.messageId)) : [{ ...item, starredAt: Date.now() }, ...current5].slice(0, MAX2);
  }
  function messageIdOf(turn) {
    return turn.messageIds[0] || turn.el.closest("[data-turn-key]")?.getAttribute("data-turn-key")?.replace(/^history-content:/, "") || turn.el.getAttribute("data-turn-key")?.replace(/^history-content:/, "") || "";
  }
  function snippetOf(turn) {
    return truncate(turnSummary3(turn) || normalizeText(turn.el.textContent ?? ""), SNIPPET);
  }
  function turnFor(bar) {
    const host2 = bar.closest(Sel3.turn);
    if (!host2) return null;
    const turns = listTurns3().filter((turn) => host2.contains(turn.el));
    return turns.find((turn) => turn.el.contains(bar) || turn.el === host2) ?? turns.findLast((turn) => turn.el.compareDocumentPosition(bar) & Node.DOCUMENT_POSITION_FOLLOWING) ?? null;
  }
  function actionBars() {
    const bars = [...document.querySelectorAll(Sel3.turnActions)].filter((bar) => !bar.closest(`[data-bloom], [role="dialog"], [inert], pre, ${Sel3.sidebars}`));
    return bars.filter((bar) => !bars.some((other) => other !== bar && other.contains(bar)));
  }
  function placeStar(button2, bar) {
    const read2 = settings22.store.replaceReadAloud ? bar.querySelector(Sel3.readAloud) : null;
    if (read2 && !read2.closest("[data-bloom]")) {
      if (button2.nextElementSibling !== read2) read2.before(button2);
      return;
    }
    const host2 = actionCluster(bar);
    if (button2.parentElement !== host2 || host2.lastElementChild !== button2) host2.append(button2);
  }
  function actionCluster(bar) {
    const buttons = [...bar.querySelectorAll("button")].filter((button2) => button2.dataset.bloom !== "message-star" && !button2.closest("[data-bloom]"));
    if (!buttons.length) return bar;
    const inner = [...bar.children].find((child) => child instanceof HTMLElement && child !== buttons[0] && buttons.every((button2) => child.contains(button2)));
    return inner ?? bar;
  }
  function headerMoreButtons() {
    const seen2 = /* @__PURE__ */ new Set();
    const buttons = [];
    const consider2 = (button2) => {
      if (!(button2 instanceof HTMLButtonElement) || seen2.has(button2)) return;
      seen2.add(button2);
      buttons.push(button2);
    };
    for (const button2 of document.querySelectorAll(Sel3.headerMore)) consider2(button2);
    for (const tip of document.querySelectorAll("[role='tooltip']")) {
      const label = normalizeText(tip.textContent ?? "");
      if (label !== "More" && label !== "更多") continue;
      const host2 = tip.parentElement;
      consider2(host2?.querySelector("button[aria-haspopup='menu']") ?? tip.previousElementSibling);
    }
    return buttons;
  }
  function headerKebab() {
    const buttons = headerMoreButtons().filter((button2) => {
      if (button2.dataset.bloom === "message-star" || button2.closest("[data-bloom], [role='dialog'], [inert]")) return false;
      if (button2.closest(Sel3.sidebars)) return false;
      const box = button2.getBoundingClientRect();
      if (box.width === 0 && box.height === 0) {
        return !!button2.closest("header, #page-header, [data-app-shell-header-toolbar], [role='toolbar'][aria-label='Chat toolbar' i]");
      }
      return box.top >= 0 && box.top < 96 && box.left > window.innerWidth * 0.5;
    });
    return buttons.toSorted((a3, b3) => b3.getBoundingClientRect().left - a3.getBoundingClientRect().left || (a3.compareDocumentPosition(b3) & Node.DOCUMENT_POSITION_FOLLOWING ? 1 : -1))[0] ?? null;
  }
  function starIconButton(label, className, onClick5, side2) {
    return h4("button", {
      class: className,
      attrs: { "type": "button", "aria-label": label, [TIP]: label, ...side2 ? { [TIP_SIDE]: side2 } : {} },
      on: {
        pointerdown: (event) => event.stopPropagation(),
        mousedown: (event) => event.stopPropagation(),
        click: (event) => {
          event.preventDefault();
          event.stopPropagation();
          onClick5(event);
        }
      }
    }, icon("star"));
  }
  function setPressed(button2, pressed) {
    const label = pressed ? "Unstar" : "Star";
    button2.setAttribute("aria-pressed", String(pressed));
    button2.setAttribute("aria-label", label);
    button2.setAttribute(TIP, label);
  }
  function listVisible() {
    return listOpen || hoverOpen;
  }
  function clearHover() {
    if (hoverTimer) window.clearTimeout(hoverTimer);
    hoverTimer = 0;
  }
  function closeList() {
    listOpen = false;
    hoverOpen = false;
    clearHover();
    intent?.enter();
    panel2?.remove();
    panel2 = null;
    panelKey = "";
    toggleBtn?.classList.remove(cl13("-open"));
    toggleBtn?.setAttribute("aria-expanded", "false");
  }
  function overChrome(node) {
    return node instanceof Node && !!(toggleBtn?.contains(node) || panel2?.contains(node));
  }
  function flash(el) {
    el.classList.add(cl13("-flash"));
    window.setTimeout(() => el.classList.remove(cl13("-flash")), FLASH_MS2);
  }
  function jumpTo(messageId) {
    const turn = listTurns3().find((item) => messageIdOf(item) === messageId);
    const el = turn?.el.closest(Sel3.turn) ?? turn?.el;
    if (!el) return;
    el.scrollIntoView({ block: "start" });
    flash(el);
  }
  function paintActions() {
    const id = currentConversationId3();
    const kept = /* @__PURE__ */ new Set();
    const existing = [...document.querySelectorAll('[data-bloom="message-star"][data-place="action"]')];
    if (!id || isTemporaryChat3()) {
      for (const button2 of existing) button2.remove();
      return;
    }
    for (const bar of actionBars()) {
      if (!isHydrated3(bar)) continue;
      const turn = turnFor(bar);
      const messageId = turn ? messageIdOf(turn) : "";
      if (!turn || !messageId) continue;
      let button2 = bar.querySelector('[data-place="action"]');
      if (!button2 || button2.dataset.id !== messageId) {
        button2?.remove();
        button2 = starIconButton("Star", cl13("-star"), () => {
          const cid = currentConversationId3();
          const live2 = listTurns3().find((item) => messageIdOf(item) === messageId);
          if (!cid || !live2) return;
          toggleStar({ conversationId: cid, messageId, role: live2.role, snippet: snippetOf(live2) });
        }, "top");
        button2.dataset.bloom = "message-star";
        button2.dataset.place = "action";
        button2.dataset.id = messageId;
      }
      setPressed(button2, hasStar(id, messageId));
      placeStar(button2, bar);
      kept.add(button2);
    }
    for (const button2 of existing) if (!kept.has(button2)) button2.remove();
  }
  function placePanel() {
    if (!panel2 || !toggleBtn) return;
    const anchor = toggleBtn.getBoundingClientRect();
    const width = panel2.offsetWidth || 288;
    const height = panel2.offsetHeight || 120;
    let top = anchor.bottom + 6;
    if (top + height > window.innerHeight - 8) top = Math.max(8, anchor.top - height - 6);
    const left = Math.max(8, Math.min(anchor.right - width, window.innerWidth - width - 8));
    panel2.dataset.place = top >= anchor.bottom ? "below" : "above";
    panel2.style.left = `${Math.round(left)}px`;
    panel2.style.top = `${Math.round(top)}px`;
  }
  function paintPanel() {
    if (!listVisible() || !toggleBtn) {
      panel2?.remove();
      panel2 = null;
      panelKey = "";
      toggleBtn?.classList.remove(cl13("-open"));
      toggleBtn?.setAttribute("aria-expanded", "false");
      return;
    }
    const items2 = mine();
    const key = items2.map((item) => `${item.messageId}	${item.snippet}`).join("\n");
    if (!panel2 || panelKey !== key) {
      panel2?.remove();
      const rows = items2.map((item) => h4(
        "div",
        { class: cl13("-row") },
        h4("button", {
          class: cl13("-jump"),
          attrs: { "type": "button" },
          on: {
            click: (event) => {
              event.preventDefault();
              event.stopPropagation();
              closeList();
              jumpTo(item.messageId);
            }
          }
        }, h4("span", { class: cl13("-role"), text: item.role === "user" ? "You" : "ChatGPT" }), h4("span", { class: cl13("-snip"), text: item.snippet || "Message" })),
        starIconButton("Unstar", cl13("-unstar"), () => toggleStar(item))
      ));
      panel2 = h4(
        "div",
        {
          class: `bloom-root ${cl13("-panel")}`,
          attrs: { "data-bloom": "star-list" },
          on: {
            pointerenter: () => {
              clearHover();
              intent?.enter();
              hoverOpen = true;
            },
            pointerleave: (event) => {
              if (overChrome(event.relatedTarget) || listOpen) return;
              intent?.leave(event);
            }
          }
        },
        h4("div", { class: cl13("-bridge"), attrs: { "aria-hidden": "true" } }),
        h4("div", { class: cl13("-head"), text: "Starred" }),
        h4("div", { class: cl13("-body") }, ...rows.length ? rows : [h4("div", { class: cl13("-empty"), text: "No starred messages in this chat" })])
      );
      document.body.append(panel2);
      panelKey = key;
    }
    placePanel();
    toggleBtn.classList.add(cl13("-open"));
    toggleBtn.setAttribute("aria-expanded", "true");
  }
  function paintHeader() {
    for (const stray of document.querySelectorAll('[data-bloom="starred"]')) stray.remove();
    const host2 = headerKebab();
    const parent = host2?.parentElement ?? null;
    const id = currentConversationId3();
    if (!host2 || !parent || parent.closest(Sel3.sidebars) || !id || isTemporaryChat3() || !isHydrated3(parent)) {
      toggleBtn?.remove();
      toggleBtn = null;
      closeList();
      return;
    }
    if (!toggleBtn) {
      toggleBtn = h4("button", {
        class: cl13("-toggle"),
        attrs: {
          "type": "button",
          "data-bloom": "message-star",
          "data-place": "header",
          "aria-label": "Starred messages",
          "aria-expanded": "false",
          [TIP]: "Starred messages",
          [TIP_SIDE]: "bottom"
        },
        on: {
          pointerdown: (event) => event.stopPropagation(),
          pointerenter: () => {
            clearHover();
            intent?.enter();
            hoverTimer = window.setTimeout(() => {
              hoverOpen = true;
              render7();
            }, HOVER_OPEN_MS);
          },
          pointerleave: (event) => {
            if (overChrome(event.relatedTarget)) return;
            clearHover();
            if (!listVisible()) return;
            intent?.leave(event);
          },
          click: (event) => {
            event.preventDefault();
            event.stopPropagation();
            listOpen = !listOpen;
            hoverOpen = listOpen;
            clearHover();
            if (!listOpen) closeList();
            render7();
          }
        }
      }, icon("star"));
    }
    if (toggleBtn.parentElement !== parent || toggleBtn.nextElementSibling !== host2) host2.before(toggleBtn);
    const box = host2.getBoundingClientRect();
    if (box.width > 0) {
      toggleBtn.style.width = `${box.width}px`;
      toggleBtn.style.height = `${box.height}px`;
    }
    toggleBtn.classList.toggle(cl13("-here"), mine().length > 0);
    paintPanel();
  }
  function paintMarks() {
    const ids = new Set(mine().map((item) => item.messageId));
    for (const tick of document.querySelectorAll('[data-bloom="navigator"] .bloom-nav-tick, [data-bloom="navigator"] .bloom-nav-row')) {
      tick.classList.toggle(cl13("-mark"), !!tick.dataset.messageId && ids.has(tick.dataset.messageId));
    }
  }
  function render7() {
    if (painting2) return;
    painting2 = true;
    try {
      for (const node of document.querySelectorAll('[data-bloom="starred"], [data-bloom="chat-star"]')) node.remove();
      paintActions();
      paintHeader();
      paintMarks();
    } finally {
      painting2 = false;
    }
  }
  function clear2() {
    closeList();
    toggleBtn?.remove();
    toggleBtn = null;
    for (const node of document.querySelectorAll('[data-bloom="message-star"], [data-bloom="star-list"], [data-bloom="starred"], [data-bloom="chat-star"]')) node.remove();
    for (const tick of document.querySelectorAll(`.${cl13("-mark")}`)) tick.classList.remove(cl13("-mark"));
  }
  var starChats_default = definePlugin({
    name: "StarChats",
    description: "Star a message from its toolbar. The star left of the top-right menu opens this chat's list.",
    authors: ["Bloom contributors"],
    tags: ["chat", "ui"],
    icon: "star",
    enabledByDefault: true,
    settings: settings22,
    styles: () => `${styles_css_default10}${settings22.store.replaceReadAloud ? hideRule([READ_HIDE]) : ""}`,
    onSettingsChange(key) {
      if (key === "messages" || key === "replaceReadAloud") render7();
    },
    start() {
      for (const node of document.querySelectorAll('[data-bloom="star-list"]')) node.remove();
      intent = hoverIntent({
        over: overChrome,
        trigger: () => toggleBtn,
        panel: () => panel2,
        setHeld(held3) {
          if (held3) {
            hoverOpen = true;
            render7();
            return;
          }
          if (listOpen) return;
          hoverOpen = false;
          render7();
        }
      });
      unwatch7 = watchBody((mutations) => hostMutations(mutations) && render7());
      const onPointerDown3 = (event) => {
        if (overChrome(event.target)) return;
        if (!listVisible()) return;
        closeList();
      };
      document.addEventListener("pointerdown", onPointerDown3, true);
      const onKeyDown2 = (event) => {
        if (event.key !== "Escape" || !listVisible()) return;
        event.preventDefault();
        closeList();
      };
      document.addEventListener("keydown", onKeyDown2, true);
      outside = () => {
        document.removeEventListener("pointerdown", onPointerDown3, true);
        document.removeEventListener("keydown", onKeyDown2, true);
      };
      render7();
    },
    stop() {
      unwatch7?.();
      unwatch7 = void 0;
      outside?.();
      outside = void 0;
      clearHover();
      intent?.dispose();
      intent = void 0;
      clear2();
    }
  });

  var BLUR = "filter:blur(6px)!important;transition:filter 0.2s ease";
  var SIDEBAR = `:is(${Sel3.sidebars})`;
  var OPEN = "data-bloom-streamer-open";
  var HOVER_ROWS = "[data-app-action-sidebar-thread-row], [data-app-action-sidebar-project-row], .bloom-recent-item";
  var SIDEBAR_TITLE = ":not([data-app-action-sidebar-thread-row] *, [data-app-action-sidebar-project-row] *)";
  function groups() {
    return {
      conversations: { selectors: isAppHost() ? ["[data-app-action-sidebar-thread-title]"] : [`${SIDEBAR} a[href*="/c/"]`, ".bloom-recent-title", ".bloom-recent-preview"], hover: true, row: "[data-app-action-sidebar-thread-row]" },
      projects: { selectors: isAppHost() ? ["[data-app-action-sidebar-project-label]"] : [`${SIDEBAR} a:is([href*="/project"], [href*="/g/g-p-"])`, "[data-app-action-sidebar-project-row]", ".bloom-recent-project"], hover: true, row: "[data-app-action-sidebar-project-row]" },
      accountAvatar: { selectors: isAppHost() ? ["[data-bloom-profile] img", "[data-bloom-menu] img", "[data-bloom-settings-avatar]"] : ["[data-bloom-profile-avatar]", "[data-bloom-menu-avatar]", "[data-bloom-profile] img", "[data-bloom-csi-avatar]", "[data-bloom-settings-avatar]"], hover: false },
      accountName: { selectors: ["[data-bloom-profile-name]", "[data-bloom-menu-name]", "[data-bloom-settings-name]", "[data-bloom-settings-username]", Sel3.settingsAccountName, Sel3.settingsAccountUsername], hover: false },
      accountEmail: { selectors: ["[data-bloom-profile-email]", "[data-bloom-menu-email]", '[role="menu"] a[href^="mailto:"]', "[data-bloom-settings-email]", Sel3.settingsAccountEmail], hover: false },
      accountAge: { selectors: ["[data-bloom-settings-age]", Sel3.settingsAccountAge], hover: false },
      accountPlan: { selectors: ["[data-bloom-settings-plan]", Sel3.settingsAccountPlan], hover: false },
      headerTitle: { selectors: isAppHost() ? [`[data-thread-title]${SIDEBAR_TITLE}`, `[data-thread-title-trigger]${SIDEBAR_TITLE}`] : ["#page-header h1", '[data-testid="conversation-title"]', '[data-testid="thread-title"]', "header [data-conversation-title]"], hover: false }
    };
  }
  var settings23 = definePluginSettings({
    conversations: { type: "boolean" /* BOOLEAN */, description: "Blur conversation titles in the sidebar and the recent chats switcher.", default: true },
    projects: { type: "boolean" /* BOOLEAN */, description: "Blur project names.", default: true },
    accountAvatar: { type: "boolean" /* BOOLEAN */, description: "Blur the account avatar, including on the official Settings page.", default: true },
    accountName: { type: "boolean" /* BOOLEAN */, description: "Blur the account name and username, including on the official Settings page.", default: true },
    accountEmail: { type: "boolean" /* BOOLEAN */, description: "Blur the account email, including on the official Settings page.", default: true },
    accountAge: { type: "boolean" /* BOOLEAN */, description: "Blur the age or birth year on the official Settings account page.", default: true },
    accountPlan: { type: "boolean" /* BOOLEAN */, description: "Blur the plan on the official Settings account page.", default: true },
    headerTitle: { type: "boolean" /* BOOLEAN */, description: "Blur the conversation title at the top of the page.", default: true }
  });
  function lift(list2, row3) {
    const parts = [`:is(${list2}):hover`, `.bloom-recent-item:hover :is(${list2})`, `:is(${list2})[${OPEN}]`];
    if (row3) {
      parts.push(
        `${row3}:hover`,
        `${row3}:hover :is(${list2})`,
        `${row3}:is(${list2}):hover`,
        `${row3}[${OPEN}]`,
        `${row3}[${OPEN}] :is(${list2})`
      );
    }
    return parts.join(",");
  }
  function css6() {
    const GROUPS2 = groups();
    return Object.entries(GROUPS2).filter(([key]) => settings23.store[key]).map(([, group]) => {
      const list2 = group.selectors.join(",");
      if (!group.hover) return `:is(${list2}){${BLUR}}`;
      const row3 = "row" in group ? group.row : void 0;
      return `:is(${list2}){${BLUR}}${lift(list2, row3)}{filter:none!important}`;
    }).join("\n");
  }
  function rowFromPoint(x4, y3) {
    for (const node of document.elementsFromPoint(x4, y3)) {
      if (node instanceof Element) {
        const row3 = node.closest(HOVER_ROWS);
        if (row3) return row3;
      }
    }
    return null;
  }
  function paintOpen(row3) {
    for (const el of document.querySelectorAll(`[${OPEN}]`)) {
      if (el !== row3) el.removeAttribute(OPEN);
    }
    if (row3 && !row3.hasAttribute(OPEN)) row3.setAttribute(OPEN, "");
  }
  var last;
  var flush = frameScheduler(() => {
    if (!last) return;
    paintOpen(rowFromPoint(last.clientX, last.clientY));
  });
  function onPointer(event) {
    last = event;
    flush();
  }
  function onPointerLeave(event) {
    if (event.relatedTarget instanceof Node && document.documentElement.contains(event.relatedTarget)) return;
    last = void 0;
    paintOpen(null);
  }
  var release4;
  var controller8;
  var streamerMode_default = definePlugin({
    name: "StreamerMode",
    description: "Blur conversation titles, project names and your account details, including official Settings, while you stream.",
    authors: ["Bloom contributors"],
    tags: ["privacy", "ui"],
    icon: "eyeOff",
    startAt: "Init" /* Init */,
    settings: settings23,
    styles: css6,
    start() {
      release4 = useIdentityMarks3();
      controller8 = new AbortController();
      const opts = { capture: true, signal: controller8.signal, passive: true };
      document.addEventListener("pointerover", onPointer, opts);
      document.addEventListener("pointermove", onPointer, opts);
      document.addEventListener("pointerout", onPointer, opts);
      window.addEventListener("pointerleave", onPointerLeave, opts);
    },
    stop() {
      controller8?.abort();
      controller8 = void 0;
      last = void 0;
      paintOpen(null);
      release4?.();
      release4 = void 0;
    }
  });

  var settings24 = definePluginSettings({
    openNewAsTemporary: { type: "boolean" /* BOOLEAN */, description: "Open New chat as a temporary chat.", default: false }
  });
  var NEW_CHAT2 = /^(?:new chat|新聊天)$/i;
  var abort2;
  function destination(temporary) {
    return temporary ? "/?temporary-chat=true" : "/";
  }
  function go2(temporary) {
    const next = destination(temporary);
    const here = `${location.pathname}${location.search}`;
    if (here === next || temporary && isTemporaryChat3() && location.pathname === "/") return;
    location.assign(next);
  }
  function isNewChat(anchor) {
    if (anchor.closest("[data-bloom]")) return false;
    try {
      const url = new URL(anchor.href, location.origin);
      return url.origin === location.origin && url.pathname === "/";
    } catch {
      return false;
    }
  }
  function isNewChatButton(button2) {
    if (button2.closest("[data-bloom], [data-app-action-sidebar-project-row]")) return false;
    return NEW_CHAT2.test(button2.getAttribute("aria-label") ?? normalizeText(button2.textContent ?? ""));
  }
  function onPointerDown2(event) {
    if (!settings24.store.openNewAsTemporary || isTemporaryChat3()) return;
    const { target: target2 } = event;
    if (!(target2 instanceof Element)) return;
    const control = target2.closest("a[href], button");
    const newChat = control instanceof HTMLAnchorElement ? isNewChat(control) : !!control && isNewChatButton(control);
    if (!control || !newChat) return;
    if (!control.closest(`${Sel3.sidebarScroll}, ${Sel3.rail}, ${Sel3.oldSidebar}, nav`)) return;
    event.preventDefault();
    event.stopPropagation();
    go2(true);
  }
  function clearButtons() {
    for (const node of document.querySelectorAll('[data-bloom="temporary-chat"]')) node.remove();
  }
  var temporaryChat_default = definePlugin({
    name: "TemporaryChat",
    description: "Optionally open New chat as a temporary chat. No extra sidebar button.",
    authors: ["Bloom contributors"],
    tags: ["privacy", "ui"],
    icon: "ghost",
    enabledByDefault: true,
    settings: settings24,
    start() {
      clearButtons();
      abort2 = new AbortController();
      document.addEventListener("pointerdown", onPointerDown2, { capture: true, signal: abort2.signal });
    },
    stop() {
      abort2?.abort();
      abort2 = void 0;
      clearButtons();
    }
  });

  var SEL = [
    '[data-chatgpt-search-unit-key$=":user"] blockquote:not(.twitter-tweet)',
    '[data-content-search-unit-key$=":user"] blockquote:not(.twitter-tweet)',
    '[data-message-author-role="user"] blockquote:not(.twitter-tweet)',
    '[data-conversation-role="user"] blockquote:not(.twitter-tweet)',
    '[data-turn-key] [data-message-author-role="user"] blockquote:not(.twitter-tweet)',
    '[data-turn-key] [data-conversation-role="user"] blockquote:not(.twitter-tweet)',
    '[class~="group/user-message"] blockquote:not(.twitter-tweet)',
    "[data-user-message-bubble] blockquote:not(.twitter-tweet)"
  ].join(",");
  var settings25 = definePluginSettings({
    italic: { type: "boolean" /* BOOLEAN */, description: "Render quoted lines in italic.", default: true },
    quotes: { type: "boolean" /* BOOLEAN */, description: "Wrap quoted lines in decorative quotation marks.", default: false }
  });
  function css7() {
    const rules = [
      `${SEL}{margin:0!important;border-inline-start:0.25rem solid var(--bloom-fg-2)!important;padding-inline-start:0.75rem!important}`,
      `${SEL}>*{margin-block:0!important}`
    ];
    if (!settings25.store.italic) rules.push(`${SEL}{font-style:inherit!important}`);
    if (!settings25.store.quotes) {
      rules.push(`${SEL}{quotes:none!important}`);
      rules.push(`${SEL}::before,${SEL}::after,${SEL} p::before,${SEL} p::after{content:none!important}`);
    }
    return rules.join("\n");
  }
  var userQuotes_default = definePlugin({
    name: "UserQuotes",
    description: "Show a left bar on quoted lines in your own messages.",
    authors: ["Bloom contributors"],
    tags: ["chat", "ui"],
    icon: "quote",
    enabledByDefault: true,
    startAt: "Init" /* Init */,
    settings: settings25,
    styles: css7
  });

  var VARIABLES = ["--thread-content-max-width", "--thread-content-width", "--user-chat-width", "--composer-container-max-width", "--thread-xl-max-width"];
  var SCOPES2 = ":root, [data-chatgpt-conversation-selection-target], #thread, #thread-bottom-container, [data-app-action-timeline-scroll]";
  var CAPPED = '[class*="thread-content-max-width"], :is([data-chatgpt-conversation-selection-target], #thread, #thread-bottom-container, form:has(textarea[name="prompt"])) :is([class*="max-w-[40rem]"], [class*="max-w-[48rem]"], [class*="max-w-3xl"], [class*="max-w-(--thread"])';
  var settings26 = definePluginSettings({
    width: { type: "slider" /* SLIDER */, description: "Maximum width of the thread and composer. ChatGPT uses about 40–48rem.", min: 40, max: 96, default: 64, unit: "rem" }
  });
  function css8() {
    const width = `${settings26.store.width}rem`;
    if (isAppHost()) {
      return `:root,[data-app-action-timeline-scroll],[data-chatgpt-composer],[data-codex-composer-root],[data-composer-input]{--thread-content-max-width:${width}!important;--composer-adjacent-max-width:${width}!important}`;
    }
    return `:is(${SCOPES2}){${VARIABLES.map((name) => `${name}:${width}!important`).join(";")}}:is(${CAPPED}){max-width:min(100%, ${width})!important}`;
  }
  var widerChat_default = definePlugin({
    name: "WiderChat",
    description: "Widen the thread and the composer.",
    authors: ["Bloom contributors"],
    tags: ["ui"],
    icon: "width",
    enabledByDefault: true,
    startAt: "Init" /* Init */,
    settings: settings26,
    styles: css8
  });

  // uspp:sites
  var sites_default = [{ id: "chatgpt", site: chatgpt_default, plugins: [((U3) => {
    const d3 = typeof boot_default === "function" ? boot_default(U3) : boot_default;
    d3.site = "chatgpt";
    return d3;
  }), ((U3) => {
    const d3 = typeof host_default === "function" ? host_default(U3) : host_default;
    d3.site = "chatgpt";
    return d3;
  }), ((U3) => {
    const d3 = typeof betterNavigator_default === "function" ? betterNavigator_default(U3) : betterNavigator_default;
    d3.site = "chatgpt";
    return d3;
  }), ((U3) => {
    const d3 = typeof betterQuotes_default === "function" ? betterQuotes_default(U3) : betterQuotes_default;
    d3.site = "chatgpt";
    return d3;
  }), ((U3) => {
    const d3 = typeof chatStateFavicons_default === "function" ? chatStateFavicons_default(U3) : chatStateFavicons_default;
    d3.site = "chatgpt";
    return d3;
  }), ((U3) => {
    const d3 = typeof cleaner_default === "function" ? cleaner_default(U3) : cleaner_default;
    d3.site = "chatgpt";
    return d3;
  }), ((U3) => {
    const d3 = typeof completeToast_default === "function" ? completeToast_default(U3) : completeToast_default;
    d3.site = "chatgpt";
    return d3;
  }), ((U3) => {
    const d3 = typeof composerOpacity_default === "function" ? composerOpacity_default(U3) : composerOpacity_default;
    d3.site = "chatgpt";
    return d3;
  }), ((U3) => {
    const d3 = typeof continue_default === "function" ? continue_default(U3) : continue_default;
    d3.site = "chatgpt";
    return d3;
  }), ((U3) => {
    const d3 = typeof customSidebarIdentity_default === "function" ? customSidebarIdentity_default(U3) : customSidebarIdentity_default;
    d3.site = "chatgpt";
    return d3;
  }), ((U3) => {
    const d3 = typeof greetingCustomizer_default === "function" ? greetingCustomizer_default(U3) : greetingCustomizer_default;
    d3.site = "chatgpt";
    return d3;
  }), ((U3) => {
    const d3 = typeof inputHistory_default === "function" ? inputHistory_default(U3) : inputHistory_default;
    d3.site = "chatgpt";
    return d3;
  }), ((U3) => {
    const d3 = typeof messageTimestamps_default === "function" ? messageTimestamps_default(U3) : messageTimestamps_default;
    d3.site = "chatgpt";
    return d3;
  }), ((U3) => {
    const d3 = typeof noDictation_default === "function" ? noDictation_default(U3) : noDictation_default;
    d3.site = "chatgpt";
    return d3;
  }), ((U3) => {
    const d3 = typeof noHomeSuggestions_default === "function" ? noHomeSuggestions_default(U3) : noHomeSuggestions_default;
    d3.site = "chatgpt";
    return d3;
  }), ((U3) => {
    const d3 = typeof noShareLink_default === "function" ? noShareLink_default(U3) : noShareLink_default;
    d3.site = "chatgpt";
    return d3;
  }), ((U3) => {
    const d3 = typeof noSidebarIdentity_default === "function" ? noSidebarIdentity_default(U3) : noSidebarIdentity_default;
    d3.site = "chatgpt";
    return d3;
  }), ((U3) => {
    const d3 = typeof noSidebarNewChat_default === "function" ? noSidebarNewChat_default(U3) : noSidebarNewChat_default;
    d3.site = "chatgpt";
    return d3;
  }), ((U3) => {
    const d3 = typeof promptQueue_default === "function" ? promptQueue_default(U3) : promptQueue_default;
    d3.site = "chatgpt";
    return d3;
  }), ((U3) => {
    const d3 = typeof recentTopics_default === "function" ? recentTopics_default(U3) : recentTopics_default;
    d3.site = "chatgpt";
    return d3;
  }), ((U3) => {
    const d3 = typeof responseNotification_default === "function" ? responseNotification_default(U3) : responseNotification_default;
    d3.site = "chatgpt";
    return d3;
  }), ((U3) => {
    const d3 = typeof settings_default === "function" ? settings_default(U3) : settings_default;
    d3.site = "chatgpt";
    return d3;
  }), ((U3) => {
    const d3 = typeof sidebarIdentityOpacity_default === "function" ? sidebarIdentityOpacity_default(U3) : sidebarIdentityOpacity_default;
    d3.site = "chatgpt";
    return d3;
  }), ((U3) => {
    const d3 = typeof sidebarOpacity_default === "function" ? sidebarOpacity_default(U3) : sidebarOpacity_default;
    d3.site = "chatgpt";
    return d3;
  }), ((U3) => {
    const d3 = typeof starChats_default === "function" ? starChats_default(U3) : starChats_default;
    d3.site = "chatgpt";
    return d3;
  }), ((U3) => {
    const d3 = typeof streamerMode_default === "function" ? streamerMode_default(U3) : streamerMode_default;
    d3.site = "chatgpt";
    return d3;
  }), ((U3) => {
    const d3 = typeof temporaryChat_default === "function" ? temporaryChat_default(U3) : temporaryChat_default;
    d3.site = "chatgpt";
    return d3;
  }), ((U3) => {
    const d3 = typeof themes_default === "function" ? themes_default(U3) : themes_default;
    d3.site = "chatgpt";
    return d3;
  }), ((U3) => {
    const d3 = typeof userQuotes_default === "function" ? userQuotes_default(U3) : userQuotes_default;
    d3.site = "chatgpt";
    return d3;
  }), ((U3) => {
    const d3 = typeof widerChat_default === "function" ? widerChat_default(U3) : widerChat_default;
    d3.site = "chatgpt";
    return d3;
  })] }];

  // uspp:plugins
  var plugins_default = [];

  // .build-deps/UserscriptPP/core/lib/utils.js
  var sleep = (ms) => new Promise((r3) => setTimeout(r3, ms));
  function debounce(fn2, ms = 100) {
    let t3;
    const d3 = function(...args) {
      clearTimeout(t3);
      t3 = setTimeout(() => fn2.apply(this, args), ms);
    };
    d3.flush = () => {
      clearTimeout(t3);
      fn2();
    };
    d3.cancel = () => clearTimeout(t3);
    return d3;
  }
  function onlyOnce(fn2) {
    let done = false, result;
    return function(...args) {
      if (done) return result;
      done = true;
      return result = fn2.apply(this, args);
    };
  }
  var escapeRegExp = (s3) => String(s3).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  function humanizeKey(key) {
    return String(key).replace(/[-_]+/g, " ").replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2").trim().split(/\s+/).map((w4) => w4.charAt(0).toUpperCase() + w4.slice(1)).join(" ");
  }
  function classNameFactory2(prefix = "") {
    return (...names) => names.flat(Infinity).filter(Boolean).map((n2) => prefix + n2).join(" ");
  }
  function classes2(...names) {
    const out = [];
    for (const n2 of names.flat(Infinity)) {
      if (!n2) continue;
      if (typeof n2 === "object") {
        for (const k4 in n2) if (n2[k4]) out.push(k4);
      } else out.push(String(n2));
    }
    return out.join(" ");
  }
  async function copyToClipboard2(text) {
    if (GM2.clipboard) {
      try {
        const r3 = GM2.clipboard(String(text), "text");
        if (r3 && typeof r3.then === "function") await r3;
        return true;
      } catch {
      }
    }
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.cssText = "position:fixed;opacity:0;top:0;left:0";
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch {
      }
      ta.remove();
      return ok;
    }
  }

  // .build-deps/UserscriptPP/core/lib/lazy.js
  function makeLazy(factory, attempts = 5) {
    let tries = 0, cache2;
    return () => {
      if (cache2 == null && tries++ < attempts) cache2 = factory();
      return cache2;
    };
  }
  function proxyLazy(factory, shouldRetry = () => true) {
    let resolved = false, value;
    const resolve = () => {
      if (!resolved && shouldRetry()) {
        value = factory();
        if (value != null) resolved = true;
      }
      return value;
    };
    const target2 = () => {
    };
    return new Proxy(target2, {
      get(_3, key) {
        if (key === "$$uspp_bloom_Resolve") return resolve;
        const real = resolve();
        if (real == null) return void 0;
        return Reflect.get(real, key);
      },
      set(_3, key, v3) {
        const real = resolve();
        if (real == null) return false;
        return Reflect.set(real, key, v3);
      },
      has(_3, key) {
        const real = resolve();
        return real != null && Reflect.has(real, key);
      },
      ownKeys() {
        const real = resolve();
        const keys = real == null ? [] : Reflect.ownKeys(real).filter((k4) => k4 !== "length" && k4 !== "name");
        return [...keys, "length", "name"];
      },
      getOwnPropertyDescriptor(_3, key) {
        if (key === "length" || key === "name") return Reflect.getOwnPropertyDescriptor(target2, key);
        const real = resolve();
        if (real == null) return void 0;
        const d3 = Reflect.getOwnPropertyDescriptor(real, key);
        if (d3) d3.configurable = true;
        return d3;
      },
      deleteProperty(_3, key) {
        const real = resolve();
        return real != null && Reflect.deleteProperty(real, key);
      },
      apply(_3, thisArg, args) {
        const real = resolve();
        if (typeof real !== "function") throw new Error("Userscript++: 懒加载的值尚未找到");
        return Reflect.apply(real, thisArg, args);
      },
      getPrototypeOf() {
        const real = resolve();
        return real == null ? Function.prototype : Reflect.getPrototypeOf(real);
      }
    });
  }

  // .build-deps/UserscriptPP/core/lib/events.js
  var logger21 = new Logger("Events", "#fde68a");
  var handlers = /* @__PURE__ */ new Map();
  var Events = Object.freeze({
    PLUGIN_TOGGLE: "pluginToggle",
    /** 插件阶段变了:{ changes: [{ name, from, to }] }(收敛结束、熔断、async start 完成或失败时发) */
    PLUGIN_PHASE: "pluginPhase",
    PLUGIN_PIN: "pluginPin",
    PLUGIN_STAR: "pluginStar",
    RELOAD_NEEDED: "reloadNeeded",
    SETTINGS_SYNC: "settingsSync",
    SITE_READY: "siteReady",
    ROUTE_CHANGE: "routeChange"
  });
  var CORE = new Set(Object.values(Events));
  var siteEvents = /* @__PURE__ */ new Set();
  function setSiteEvents(list2) {
    siteEvents = new Set(Array.isArray(list2) ? list2 : []);
  }
  var isKnownEvent = (name) => CORE.has(name) || siteEvents.has(name);
  function subscribe(event, handler) {
    if (!isKnownEvent(event)) logger21.debug(`订阅了当前站点没有声明的事件 ${event}`);
    let set = handlers.get(event);
    if (!set) handlers.set(event, set = /* @__PURE__ */ new Set());
    set.add(handler);
    return () => set.delete(handler);
  }
  function dispatch(event, data) {
    const set = handlers.get(event);
    if (!set) return;
    for (const h5 of [...set]) {
      try {
        h5(data);
      } catch (e3) {
        logger21.error(`事件 ${event} 的处理函数出错`, e3);
      }
    }
  }

  // .build-deps/UserscriptPP/core/lib/settings.js
  var logger22 = new Logger("Settings", "#86efac");
  var STORAGE_KEY4 = "UserscriptPPSettings";
  var SITE_STORAGE_KEY = `UserscriptPP:${SCRIPT_ID}:settings`;
  var IDB_NAME = `UserscriptPP:${SCRIPT_ID}`;
  var IDB_STORE = "kv";
  var BIGINT_TAG = "$usppBigint";
  var PlainSettings = { plugins: {} };
  var defaultResolver = () => void 0;
  function setDefaultResolver(fn2) {
    defaultResolver = fn2;
  }
  var isRegisteredPlugin = () => false;
  function setPluginRegistry(fn2) {
    isRegisteredPlugin = fn2;
  }
  var ready = false;
  var globalListeners = /* @__PURE__ */ new Set();
  var pathListeners = /* @__PURE__ */ new Map();
  var prefixListeners = /* @__PURE__ */ new Map();
  function addTo(map, key, fn2) {
    let s3 = map.get(key);
    if (!s3) map.set(key, s3 = /* @__PURE__ */ new Set());
    s3.add(fn2);
  }
  function callSafe(fn2, ...args) {
    try {
      fn2(...args);
    } catch (e3) {
      logger22.error("设置监听者出错", e3);
    }
  }
  var dirty = /* @__PURE__ */ new Set();
  function emitChange(path, value) {
    for (const fn2 of [...globalListeners]) callSafe(fn2, value, path);
    const exact = pathListeners.get(path);
    if (exact) for (const fn2 of [...exact]) callSafe(fn2, value, path);
    for (const [prefix, set] of prefixListeners) {
      if (path.startsWith(prefix)) {
        for (const fn2 of [...set]) callSafe(fn2, value, path);
      }
    }
  }
  var explicit = /* @__PURE__ */ new Set();
  function markExplicit(path, value) {
    const parts = path.split(".");
    if (parts[0] !== "plugins") return;
    if (parts.length === 1) {
      markExplicitFrom({ plugins: value });
      return;
    }
    if (parts.length === 2) {
      const prefix = path + ".";
      for (const k4 of [...explicit]) if (k4.startsWith(prefix)) explicit.delete(k4);
      if (value && typeof value === "object" && !Array.isArray(value)) for (const k4 of Object.keys(value)) explicit.add(prefix + k4);
      return;
    }
    const key = parts.slice(0, 3).join(".");
    if (parts.length === 3 && value === void 0) explicit.delete(key);
    else explicit.add(key);
  }
  function markExplicitFrom(data) {
    explicit.clear();
    const plugins3 = data?.plugins;
    if (!plugins3 || typeof plugins3 !== "object") return;
    for (const [name, entry2] of Object.entries(plugins3)) {
      if (entry2 && typeof entry2 === "object" && !Array.isArray(entry2)) for (const k4 of Object.keys(entry2)) explicit.add(`plugins.${name}.${k4}`);
    }
  }
  function notify2(path, value) {
    markExplicit(path, value);
    emitChange(path, value);
    if (ready) dirty.add(path);
    scheduleSave();
  }
  var SettingsStore = {
    addChangeListener(path, fn2) {
      addTo(pathListeners, path, fn2);
    },
    removeChangeListener(path, fn2) {
      pathListeners.get(path)?.delete(fn2);
    },
    addPrefixChangeListener(prefix, fn2) {
      addTo(prefixListeners, prefix, fn2);
    },
    removePrefixChangeListener(prefix, fn2) {
      prefixListeners.get(prefix)?.delete(fn2);
    },
    addGlobalChangeListener(fn2) {
      globalListeners.add(fn2);
    },
    removeGlobalChangeListener(fn2) {
      globalListeners.delete(fn2);
    },
    /** 直接改了 PlainSettings 之后调用:给出改动的路径时按普通写入处理(记为本页未落盘的改动,不会被别的标签页的同步盖掉) */
    markAsChanged(path) {
      if (typeof path === "string" && path) {
        const v3 = getPath(PlainSettings, path);
        markExplicit(path, v3);
        if (ready) dirty.add(path);
        emitChange(path, v3);
      } else for (const fn2 of [...globalListeners]) callSafe(fn2, PlainSettings, "");
      scheduleSave();
    }
  };
  var getPath = (obj, path) => path.split(".").reduce((o3, k4) => o3 == null ? void 0 : o3[k4], obj);
  var RAW = Symbol("uspp.raw");
  var proxyCache = /* @__PURE__ */ new WeakMap();
  function makeProxy(obj, path) {
    let byPath = proxyCache.get(obj);
    if (!byPath) proxyCache.set(obj, byPath = /* @__PURE__ */ new Map());
    const cached = byPath.get(path);
    if (cached) return cached;
    const proxy = new Proxy(obj, {
      get(target2, key, receiver) {
        if (key === RAW) return target2;
        if (typeof key === "symbol") return Reflect.get(target2, key, receiver);
        let v3 = target2[key];
        const full = path ? `${path}.${key}` : key;
        if (v3 === void 0) {
          const parts = full.split(".");
          if (parts.length === 3 && parts[0] === "plugins") {
            const def = defaultOf(parts[1], parts[2]);
            if (def !== void 0) {
              target2[key] = def;
              v3 = def;
            }
          }
        }
        if (v3 !== null && typeof v3 === "object" && !(v3 instanceof Date)) return makeProxy(v3, full);
        return v3;
      },
      set(target2, key, value) {
        if (typeof key === "symbol") return Reflect.set(target2, key, value);
        if (value && typeof value === "object" && value[RAW]) value = value[RAW];
        if (Object.is(target2[key], value) && key in target2) return true;
        target2[key] = value;
        notify2(path ? `${path}.${key}` : key, value);
        return true;
      },
      deleteProperty(target2, key) {
        if (!(key in target2)) return true;
        delete target2[key];
        if (typeof key !== "symbol") notify2(path ? `${path}.${key}` : key, void 0);
        return true;
      }
    });
    byPath.set(path, proxy);
    return proxy;
  }
  var Settings = makeProxy(PlainSettings, "");
  function replacer(_3, v3) {
    return typeof v3 === "bigint" ? { [BIGINT_TAG]: v3.toString() } : v3;
  }
  function reviver(_3, v3) {
    if (v3 && typeof v3 === "object" && typeof v3[BIGINT_TAG] === "string" && Object.keys(v3).length === 1) {
      try {
        return BigInt(v3[BIGINT_TAG]);
      } catch {
        return 0n;
      }
    }
    return v3;
  }
  var serialize = (obj) => JSON.stringify(obj, replacer);
  function defaultOf(plugin, key) {
    const def = defaultResolver(plugin, key);
    return def !== null && typeof def === "object" ? JSON.parse(serialize(def), reviver) : def;
  }
  var isDefault = (plugin, key, value) => {
    const def = defaultResolver(plugin, key);
    return def !== void 0 && serialize(def) === serialize(value);
  };
  function persistable() {
    const out = { ...PlainSettings };
    const plugins3 = PlainSettings.plugins;
    if (plugins3 && typeof plugins3 === "object") {
      out.plugins = {};
      for (const [name, entry2] of Object.entries(plugins3)) {
        if (!entry2 || typeof entry2 !== "object" || Array.isArray(entry2)) {
          out.plugins[name] = entry2;
          continue;
        }
        const kept = {};
        for (const [k4, v3] of Object.entries(entry2)) if (explicit.has(`plugins.${name}.${k4}`) || !isDefault(name, k4, v3)) kept[k4] = v3;
        out.plugins[name] = kept;
      }
    }
    return out;
  }
  var SAVED_AT = "$savedAt";
  var REV = "$rev";
  var WRITER = "$writer";
  var META_KEYS = [SAVED_AT, REV, WRITER];
  var savedAtOf = (data) => data && Number(data[SAVED_AT]) || 0;
  var revOf = (data) => data && Number(data[REV]) || 0;
  var cmpVer = (a3, b3) => a3.rev - b3.rev || (a3.writer < b3.writer ? -1 : a3.writer > b3.writer ? 1 : 0);
  var TAB_WRITER = (() => {
    try {
      if (W3.crypto?.randomUUID) return W3.crypto.randomUUID().replace(/-/g, "").slice(0, 16);
    } catch {
    }
    return Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 10);
  })();
  function parseStored(raw2) {
    try {
      let v3 = raw2;
      for (let i3 = 0; i3 < 3 && typeof v3 === "string"; i3++) v3 = JSON.parse(v3, reviver);
      if (v3 && typeof v3 === "object" && !Array.isArray(v3)) {
        v3 = JSON.parse(JSON.stringify(v3), reviver);
        for (const k4 of META_KEYS) {
          const n2 = k4 === WRITER ? typeof v3[k4] === "string" ? v3[k4] : "" : Number(v3[k4]) || 0;
          delete v3[k4];
          Object.defineProperty(v3, k4, { value: n2, enumerable: false, configurable: true });
        }
        delete v3.$mirror;
        if (v3.plugins && typeof v3.plugins === "object" && Object.keys(v3.plugins).length > 0) return v3;
      }
    } catch {
    }
    return null;
  }
  function idbOpen() {
    return new Promise((resolve, reject) => {
      const idb = W3.indexedDB || window.indexedDB;
      if (!idb) return reject(new Error("no indexedDB"));
      const req = idb.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(IDB_STORE)) req.result.createObjectStore(IDB_STORE);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  async function idbGet(key) {
    const db2 = await idbOpen();
    try {
      return await new Promise((resolve, reject) => {
        const r3 = db2.transaction(IDB_STORE, "readonly").objectStore(IDB_STORE).get(key);
        r3.onsuccess = () => resolve(r3.result);
        r3.onerror = () => reject(r3.error);
      });
    } finally {
      db2.close();
    }
  }
  async function idbSet(key, value) {
    const db2 = await idbOpen();
    try {
      await new Promise((resolve, reject) => {
        const tx2 = db2.transaction(IDB_STORE, "readwrite");
        tx2.objectStore(IDB_STORE).put(value, key);
        tx2.oncomplete = () => resolve();
        tx2.onerror = () => reject(tx2.error);
      });
    } finally {
      db2.close();
    }
  }
  function lsGet() {
    try {
      return (W3.localStorage || localStorage).getItem(SITE_STORAGE_KEY);
    } catch {
      return null;
    }
  }
  function replaceContents(data) {
    for (const k4 of Object.keys(PlainSettings)) delete PlainSettings[k4];
    Object.assign(PlainSettings, data);
    if (!PlainSettings.plugins || typeof PlainSettings.plugins !== "object") PlainSettings.plugins = {};
  }
  function mergeMissing(into, from) {
    for (const k4 of Object.keys(from)) {
      if (!(k4 in into)) into[k4] = from[k4];
      else if (into[k4] && from[k4] && typeof into[k4] === "object" && typeof from[k4] === "object" && !Array.isArray(into[k4])) mergeMissing(into[k4], from[k4]);
    }
    return into;
  }
  var syncBase = null;
  function withoutSame(from, base) {
    if (!base || typeof base !== "object") return from;
    for (const k4 of Object.keys(from)) {
      if (!(k4 in base)) continue;
      const a3 = from[k4], b3 = base[k4];
      if (a3 && b3 && typeof a3 === "object" && typeof b3 === "object" && !Array.isArray(a3) && !Array.isArray(b3)) {
        withoutSame(a3, b3);
        if (Object.keys(a3).length === 0) delete from[k4];
      } else if (JSON.stringify(a3, replacer) === JSON.stringify(b3, replacer)) delete from[k4];
    }
    return from;
  }
  var asyncOnlyGm = false;
  var BOOT_KEY = `${SITE_STORAGE_KEY}:boot`;
  function loadSync() {
    if (!GM2.get) {
      asyncOnlyGm = true;
      return false;
    }
    try {
      const probe = GM2.get(META_KEY);
      if (probe && typeof probe.then === "function") {
        asyncOnlyGm = true;
        return false;
      }
      const v22 = readV2();
      let data = null;
      if (v22) {
        data = v22.data;
        adoptV2(v22);
      } else {
        const raw2 = GM2.get(STORAGE_KEY4);
        if (raw2 && typeof raw2.then === "function") {
          asyncOnlyGm = true;
          return false;
        }
        data = parseStored(raw2);
        if (data) migrate = true;
      }
      if (data && data.plugins && Object.keys(data.plugins).length) {
        syncBase = JSON.parse(serialize(data), reviver);
        const pre = [...explicit];
        replaceContents(data);
        markExplicitFrom(data);
        for (const k4 of pre) explicit.add(k4);
        return true;
      }
    } catch (e3) {
      logger22.warn("同步读取设置失败", e3);
    }
    return false;
  }
  function applyBootSnapshot() {
    if (!useSiteStorage()) return false;
    let snap;
    try {
      snap = JSON.parse((W3.localStorage || localStorage).getItem(BOOT_KEY) || "null");
    } catch {
      return false;
    }
    const enabled = snap && typeof snap.enabled === "object" ? snap.enabled : null;
    if (!enabled) return false;
    const base = { plugins: {} };
    for (const [name, on2] of Object.entries(enabled)) {
      if (typeof on2 !== "boolean") continue;
      (PlainSettings.plugins[name] ??= {}).enabled = on2;
      base.plugins[name] = { enabled: on2 };
    }
    syncBase = base;
    return true;
  }
  function writeBootSnapshot() {
    if (!ready || !asyncOnlyGm || !useSiteStorage()) return;
    const enabled = {};
    for (const [name, entry2] of Object.entries(PlainSettings.plugins || {})) {
      if (typeof entry2?.enabled === "boolean") enabled[name] = entry2.enabled;
    }
    try {
      (W3.localStorage || localStorage).setItem(BOOT_KEY, JSON.stringify({ enabled }));
    } catch {
    }
  }
  function richness(v3, key) {
    if (key === "enabled") return 0;
    if (Array.isArray(v3)) return 1 + v3.reduce((n2, x4) => n2 + richness(x4), 0);
    if (v3 && typeof v3 === "object") return 1 + Object.keys(v3).reduce((n2, k4) => n2 + richness(v3[k4], k4), 0);
    if (v3 === "" || v3 == null) return 0;
    return 1;
  }
  var isEmpty = (v3) => v3 == null || v3 === "" || Array.isArray(v3) && v3.length === 0 || typeof v3 === "object" && !Array.isArray(v3) && Object.keys(v3).length === 0;
  function fillFrom(into, from) {
    for (const k4 of Object.keys(from)) {
      const a3 = into[k4], b3 = from[k4];
      if (!(k4 in into) || isEmpty(a3) && !isEmpty(b3)) into[k4] = b3;
      else if (a3 && b3 && typeof a3 === "object" && typeof b3 === "object" && !Array.isArray(a3) && !Array.isArray(b3)) fillFrom(a3, b3);
    }
    return into;
  }
  var useSiteStorage = () => !isGeneric();
  async function loadAsync() {
    let v22 = null, legacy = null;
    try {
      v22 = await awaitMaybe(readV2());
      if (!v22 && GM2.get) legacy = parseStored(await awaitMaybe(GM2.get(STORAGE_KEY4)));
    } catch (e3) {
      logger22.debug("从 GM 读取失败", e3);
    }
    if (v22 && !Object.keys(v22.data.plugins).length) v22 = null;
    const stamped = (d3) => !!(revOf(d3) || savedAtOf(d3));
    let chosen = null, restored = false;
    if (v22) {
      adoptV2(v22);
      chosen = { name: "GM", data: v22.data };
      const m3 = readMirror();
      if (m3) for (const [part, ver] of m3.vers) {
        const gmVer = v22.vers.get(part) || noVer;
        const base = m3.base.get(part);
        if (!base || cmpVer(ver, gmVer) <= 0 || cmpVer(base, gmVer) !== 0) continue;
        if (part === META) Object.assign(chosen.data, metaContentOf(m3.doc));
        else if (m3.doc.plugins[part] !== void 0) chosen.data.plugins[part] = m3.doc.plugins[part];
        else delete chosen.data.plugins[part];
        forceParts.add(part);
        lastBody.delete(part);
        restored = true;
        logger22.info(`本页上次写入的 ${part === META ? "顶层设置" : part} 没落到脚本管理器存储里,已从本站镜像补回`);
      }
    } else if (legacy && stamped(legacy)) {
      chosen = { name: "GM", data: legacy };
      migrate = true;
    } else {
      const found = legacy ? [{ name: "GM", data: legacy, rev: revOf(legacy), at: savedAtOf(legacy), score: richness(legacy) }] : [];
      if (useSiteStorage()) {
        for (const [name, read2] of [["IndexedDB", () => idbGet(SITE_STORAGE_KEY)], ["localStorage", lsGet]]) {
          try {
            const data = parseStored(await read2());
            if (data) found.push({ name, data, rev: revOf(data), at: savedAtOf(data), score: richness(data) });
          } catch (e3) {
            logger22.debug(`从 ${name} 读取失败`, e3);
          }
        }
      }
      if (found.length) {
        found.sort((a3, b3) => b3.rev - a3.rev || b3.at - a3.at || b3.score - a3.score);
        chosen = found[0];
        if (!chosen.at && !chosen.rev) for (const f3 of found.slice(1)) fillFrom(chosen.data, f3.data);
        restored = chosen.name !== "GM";
        migrate = true;
      }
    }
    if (chosen) {
      const data = chosen.data;
      const memory2 = withoutSame(JSON.parse(serialize(PlainSettings), reviver), syncBase);
      syncBase = null;
      const pre = [...explicit];
      markExplicitFrom(data);
      for (const k4 of pre) explicit.add(k4);
      replaceContents(mergeMissing(data, memory2));
      logger22.info(`设置已从 ${chosen.name} 读取`);
    }
    ready = true;
    writeBootSnapshot();
    if ((restored || migrate) && GM2.set) {
      if (restored) logger22.info(`已从本站的 ${chosen.name === "GM" ? "镜像" : chosen.name} 救回设置并写回脚本管理器存储`);
      scheduleSave();
    }
    for (const [part, x4] of [...pendingParts]) {
      pendingParts.delete(part);
      applyRemotePart(part, x4.content, x4.ver, x4.extra);
    }
    return !!chosen;
  }
  var META_KEY = `${STORAGE_KEY4}:meta`;
  var PART_PREFIX = `${STORAGE_KEY4}:p:`;
  var META = "$meta";
  var FORMAT = 2;
  var partKey = (part) => part === META ? META_KEY : PART_PREFIX + part;
  function partsOfPath(path) {
    const parts = path.split(".");
    if (parts[0] !== "plugins") return [META];
    if (parts.length === 1) return Object.keys(PlainSettings.plugins || {});
    return [parts[1]];
  }
  var noVer = { rev: 0, writer: "" };
  var partVer = /* @__PURE__ */ new Map();
  var lastBody = /* @__PURE__ */ new Map();
  var knownParts = /* @__PURE__ */ new Set();
  var migrate = false;
  function parsePart(raw2) {
    try {
      let v3 = raw2;
      for (let i3 = 0; i3 < 3 && typeof v3 === "string"; i3++) v3 = JSON.parse(v3, reviver);
      if (!v3 || typeof v3 !== "object" || Array.isArray(v3)) return null;
      v3 = JSON.parse(JSON.stringify(v3), reviver);
      const ver = { rev: Number(v3[REV]) || 0, writer: typeof v3[WRITER] === "string" ? v3[WRITER] : "" };
      const out = { content: v3, ver, savedAt: Number(v3[SAVED_AT]) || 0, parts: Array.isArray(v3.$parts) ? v3.$parts.filter((x4) => typeof x4 === "string") : [], deleted: v3.$deleted === true };
      for (const k4 of [...META_KEYS, "$parts", "$v", "$deleted"]) delete v3[k4];
      if (Object.keys(v3).length === 1 && "$value" in v3) out.content = v3.$value;
      return out;
    } catch {
      return null;
    }
  }
  function readPart(part) {
    if (!GM2.get) return null;
    try {
      const raw2 = GM2.get(partKey(part));
      if (raw2 && typeof raw2.then === "function") return raw2.then(parsePart, () => null);
      return parsePart(raw2);
    } catch {
      return null;
    }
  }
  var awaitMaybe = async (v3) => v3 && typeof v3.then === "function" ? await v3 : v3;
  function readV2() {
    const meta = readPart(META);
    const build = async (metaV) => {
      if (!metaV) return null;
      const data2 = { ...metaV.content, plugins: {} };
      const vers2 = /* @__PURE__ */ new Map([[META, metaV.ver]]);
      const parts2 = new Set(metaV.parts);
      for (const name of parts2) {
        const p3 = await awaitMaybe(readPart(name));
        if (!p3) continue;
        vers2.set(name, p3.ver);
        if (!p3.deleted) data2.plugins[name] = p3.content;
      }
      return { data: data2, vers: vers2, parts: parts2, savedAt: metaV.savedAt };
    };
    if (meta && typeof meta.then === "function") return meta.then(build);
    if (!meta) return null;
    const data = { ...meta.content, plugins: {} };
    const vers = /* @__PURE__ */ new Map([[META, meta.ver]]);
    const parts = new Set(meta.parts);
    for (const name of parts) {
      const p3 = readPart(name);
      if (!p3 || typeof p3.then === "function") continue;
      vers.set(name, p3.ver);
      if (!p3.deleted) data.plugins[name] = p3.content;
    }
    return { data, vers, parts, savedAt: meta.savedAt };
  }
  function adoptV2(v22) {
    for (const [k4, v3] of v22.vers) partVer.set(k4, v3);
    for (const n2 of v22.parts) knownParts.add(n2);
    lastBody.clear();
    lastBody.set(META, serialize(metaContentOf(v22.data)));
    for (const n2 of v22.parts) if (v22.data.plugins[n2]) lastBody.set(n2, serialize(v22.data.plugins[n2]));
  }
  var metaContentOf = (data) => {
    const out = { ...data };
    delete out.plugins;
    return out;
  };
  function persistablePart(part) {
    if (part === META) return metaContentOf(PlainSettings);
    const entry2 = PlainSettings.plugins?.[part];
    if (entry2 === void 0) return void 0;
    if (!entry2 || typeof entry2 !== "object" || Array.isArray(entry2)) return entry2;
    const kept = {};
    for (const [k4, v3] of Object.entries(entry2)) if (explicit.has(`plugins.${part}.${k4}`) || !isDefault(part, k4, v3)) kept[k4] = v3;
    return kept;
  }
  var sortedParts = () => [...knownParts].sort();
  var bodyOf = (part, content) => part === META ? serialize({ ...content, $parts: sortedParts() }) : content === void 0 ? "$deleted" : serialize(content);
  var under = (set, path) => {
    for (const d3 of set) if (d3 === path || d3.startsWith(path + ".") || path.startsWith(d3 + ".")) return true;
    return false;
  };
  var getRel = (obj, rel) => rel === "" ? obj : getPath(obj, rel);
  var prefixOf = (part) => part === META ? "" : `plugins.${part}`;
  var relOf = (part, p3) => {
    const pre = prefixOf(part);
    return pre === "" ? p3 : p3 === pre ? "" : p3.slice(pre.length + 1);
  };
  var inflight = /* @__PURE__ */ new Map();
  var forceParts = /* @__PURE__ */ new Set();
  var reasserts = 0;
  var MAX_REASSERTS = 3;
  var VERIFY_MS = 400;
  var verifyTimer = 0;
  var pendingParts = /* @__PURE__ */ new Map();
  function protectAndReassert(paths) {
    if (!paths.length) {
      reasserts = 0;
      return;
    }
    if (++reasserts > MAX_REASSERTS) {
      logger22.warn(`设置和别的标签页反复冲突,已放弃重写:${paths.join(", ")}`);
      reasserts = 0;
      return;
    }
    for (const p3 of paths) {
      dirty.add(p3);
      for (const part of partsOfPath(p3)) lastBody.delete(part);
    }
    scheduleSave();
  }
  var staleTimers = /* @__PURE__ */ new Map();
  function staleSeen(part) {
    if (staleTimers.has(part)) return;
    staleTimers.set(part, setTimeout(async () => {
      staleTimers.delete(part);
      const cur = partVer.get(part) || noVer;
      let r3;
      try {
        r3 = await awaitMaybe(readPart(part));
      } catch {
        r3 = null;
      }
      if (r3 && cmpVer(r3.ver, cur) >= 0) {
        if (cmpVer(r3.ver, cur) > 0) applyRemotePart(part, r3.deleted ? void 0 : r3.content, r3.ver, { parts: r3.parts, deleted: r3.deleted });
        return;
      }
      forceParts.add(part);
      lastBody.delete(part);
      scheduleSave();
    }, VERIFY_MS));
  }
  function applyRemotePart(part, content, ver, extra = {}) {
    if (!part || !ver) return 0;
    if (!ready) {
      const prev = pendingParts.get(part);
      if (!prev || cmpVer(ver, prev.ver) > 0) pendingParts.set(part, { content, ver, extra });
      return 0;
    }
    const discovered = [];
    if (part === META && Array.isArray(extra.parts)) {
      for (const n2 of extra.parts) if (!knownParts.has(n2)) {
        knownParts.add(n2);
        discovered.push(n2);
      }
    }
    const cur = partVer.get(part) || noVer;
    const fromOther = ver.writer !== TAB_WRITER;
    const fl = inflight.get(part);
    const sibling = !!(fl && fromOther && ver.rev && ver.rev === fl.ver.rev);
    const c3 = cmpVer(ver, cur);
    let changed = 0;
    if (sibling || c3 > 0) changed = mergePart(part, content, ver, extra, fl, sibling);
    else if (c3 < 0 && fromOther) staleSeen(part);
    for (const n2 of discovered) {
      watchPart(n2);
      catchUpPart(n2);
    }
    return changed;
  }
  function mergePart(part, content, ver, extra, fl, sibling) {
    if (fl && !sibling && ver.rev > fl.ver.rev) inflight.delete(part);
    const protect = new Set(dirty);
    const keep = [];
    if (sibling) {
      const theirsWin = cmpVer(ver, fl.ver) > 0;
      for (const [p3, ours] of fl.paths) {
        const rel = relOf(part, p3);
        const theirs = content == null ? void 0 : getRel(content, rel);
        const changedByThem = !fl.base || serialize(theirs ?? null) !== serialize((fl.base && getRel(fl.base, rel)) ?? null);
        if (changedByThem && theirsWin) continue;
        protect.add(p3);
        if (serialize(theirs ?? null) !== serialize(ours ?? null)) keep.push(p3);
      }
      inflight.delete(part);
    }
    const cur = partVer.get(part) || noVer;
    if (cmpVer(ver, cur) > 0) partVer.set(part, ver);
    const deleted = !!extra.deleted || part !== META && content == null;
    if (part === META) lastBody.set(META, serialize({ ...content, $parts: [...new Set(extra.parts || [])].sort() }));
    else lastBody.set(part, deleted ? "$deleted" : serialize(content));
    const changedPaths = [];
    const removed = (full, gone) => {
      if (gone && typeof gone === "object" && !Array.isArray(gone) && Object.keys(gone).length) {
        for (const k4 of Object.keys(gone)) removed(`${full}.${k4}`, gone[k4]);
        return;
      }
      changedPaths.push(full);
      emitChange(full, void 0);
    };
    const walk = (target2, src, path) => {
      for (const k4 of Object.keys(src)) {
        if (path === "" && k4 === "plugins") continue;
        const full = path ? `${path}.${k4}` : k4;
        const a3 = target2[k4], b3 = src[k4];
        if (a3 && b3 && typeof a3 === "object" && typeof b3 === "object" && !Array.isArray(a3) && !Array.isArray(b3)) {
          walk(a3, b3, full);
          continue;
        }
        if (under(protect, full)) continue;
        markExplicit(full, b3);
        if (JSON.stringify(a3, replacer) === JSON.stringify(b3, replacer)) continue;
        target2[k4] = b3;
        changedPaths.push(full);
        emitChange(full, b3);
      }
      for (const k4 of Object.keys(target2)) {
        if (Object.prototype.hasOwnProperty.call(src, k4)) continue;
        if (path === "" && k4 === "plugins") continue;
        const full = path ? `${path}.${k4}` : k4;
        if (under(protect, full)) continue;
        const parts = full.split(".");
        if (parts.length === 3 && parts[0] === "plugins") {
          explicit.delete(full);
          const def = defaultOf(parts[1], parts[2]);
          if (def !== void 0) {
            if (serialize(target2[k4]) === serialize(def)) continue;
            target2[k4] = def;
            changedPaths.push(full);
            emitChange(full, def);
            continue;
          }
        }
        const gone = target2[k4];
        delete target2[k4];
        removed(full, gone);
      }
    };
    if (part === META) walk(PlainSettings, content || {}, "");
    else {
      const full = `plugins.${part}`;
      const plugins3 = PlainSettings.plugins;
      if (deleted && !isRegisteredPlugin(part)) {
        if (plugins3[part] !== void 0 && !under(protect, full)) {
          const gone = plugins3[part];
          delete plugins3[part];
          markExplicit(full, void 0);
          removed(full, gone);
        }
      } else {
        const target2 = plugins3[part] && typeof plugins3[part] === "object" && !Array.isArray(plugins3[part]) ? plugins3[part] : plugins3[part] = {};
        const src = deleted ? {} : content;
        if (src && typeof src === "object" && !Array.isArray(src)) walk(target2, src, full);
        else if (!under(protect, full) && JSON.stringify(plugins3[part], replacer) !== JSON.stringify(src, replacer)) {
          plugins3[part] = src;
          changedPaths.push(full);
          emitChange(full, src);
        }
      }
    }
    if (changedPaths.length) {
      logger22.debug(`已从其他标签页同步 ${changedPaths.length} 项设置`);
      dispatch(Events.SETTINGS_SYNC, { paths: changedPaths });
    }
    if (sibling) {
      if (keep.length) logger22.debug(`和别的标签页同时保存,重写本页的 ${keep.length} 项`);
      protectAndReassert(keep);
    }
    writeBootSnapshot();
    return changedPaths.length;
  }
  function replaceAll(data) {
    const before = JSON.parse(serialize(PlainSettings), reviver);
    replaceContents(data);
    markExplicitFrom(PlainSettings);
    const paths = [];
    const diff = (a3, b3, path) => {
      const isObj = (v3) => v3 && typeof v3 === "object" && !Array.isArray(v3);
      if (isObj(a3) && isObj(b3)) {
        for (const k4 of /* @__PURE__ */ new Set([...Object.keys(a3), ...Object.keys(b3)])) diff(a3[k4], b3[k4], path ? `${path}.${k4}` : k4);
        return;
      }
      if (JSON.stringify(a3, replacer) !== JSON.stringify(b3, replacer)) paths.push(path);
    };
    diff(before, PlainSettings, "");
    for (const path of paths) {
      const v3 = path.split(".").reduce((o3, k4) => o3 == null ? void 0 : o3[k4], PlainSettings);
      emitChange(path, v3);
      if (ready) dirty.add(path);
    }
    scheduleSave();
    return paths.length;
  }
  var CHANNEL = `uspp-bloom-settings:${SCRIPT_ID}`;
  var channel = null;
  var openWriters = /* @__PURE__ */ new Map();
  function getChannel() {
    if (channel !== null) return channel || null;
    channel = false;
    try {
      const BC = W3.BroadcastChannel || (typeof BroadcastChannel !== "undefined" ? BroadcastChannel : null);
      if (!BC) return null;
      channel = new BC(CHANNEL);
      channel.onmessage = (e3) => onChannel(e3.data);
    } catch {
      channel = false;
    }
    return channel || null;
  }
  function post(msg) {
    try {
      getChannel()?.postMessage({ ...msg, w: TAB_WRITER });
    } catch {
    }
  }
  function onChannel(m3) {
    if (!m3 || typeof m3 !== "object" || m3.w === TAB_WRITER) return;
    if (m3.t === "begin") {
      openWriters.set(m3.w, Date.now());
      return;
    }
    if (m3.t !== "done") return;
    openWriters.delete(m3.w);
    for (const x4 of Array.isArray(m3.parts) ? m3.parts : []) {
      if (!x4 || typeof x4.part !== "string" || !x4.ver) continue;
      let content;
      try {
        content = x4.body == null ? void 0 : JSON.parse(x4.body, reviver);
      } catch {
        continue;
      }
      applyRemotePart(x4.part, content, { rev: Number(x4.ver.rev) || 0, writer: String(x4.ver.writer || "") }, { parts: x4.parts, deleted: !!x4.deleted });
    }
  }
  var sleep2 = (ms) => new Promise((r3) => setTimeout(r3, ms));
  async function waitOpenWriters() {
    const t0 = Date.now();
    for (; ; ) {
      const now2 = Date.now();
      for (const [w4, at] of openWriters) if (now2 - at > 1500) openWriters.delete(w4);
      if (!openWriters.size || now2 - t0 > 300) return;
      await sleep2(10);
    }
  }
  var LOCK = `uspp-bloom-settings:${SCRIPT_ID}`;
  var lockManager = () => {
    try {
      return W3.navigator?.locks?.request ? W3.navigator.locks : null;
    } catch {
      return null;
    }
  };
  async function withLock(fn2) {
    const L3 = lockManager();
    if (!L3) return fn2(false);
    let granted = false;
    const ac = typeof AbortController === "function" ? new AbortController() : null;
    const timer4 = ac ? setTimeout(() => {
      if (!granted) ac.abort();
    }, 3e3) : 0;
    try {
      return await L3.request(LOCK, ac ? { signal: ac.signal } : {}, async () => {
        granted = true;
        clearTimeout(timer4);
        return fn2(true);
      });
    } catch (e3) {
      if (granted) throw e3;
      logger22.debug("拿不到设置写入锁,直接写", e3);
      return fn2(false);
    } finally {
      clearTimeout(timer4);
    }
  }
  var MIRROR = "$mirror";
  function readMirror() {
    if (!useSiteStorage()) return null;
    try {
      const raw2 = (W3.localStorage || localStorage).getItem(SITE_STORAGE_KEY);
      if (!raw2) return null;
      const v3 = JSON.parse(raw2, reviver);
      const m3 = v3 && v3[MIRROR];
      if (!m3 || m3.v !== FORMAT || typeof m3.vers !== "object") return null;
      const doc = { ...v3 };
      for (const k4 of [...META_KEYS, MIRROR]) delete doc[k4];
      if (!doc.plugins || typeof doc.plugins !== "object") doc.plugins = {};
      const ver = (x4) => Array.isArray(x4) ? { rev: Number(x4[0]) || 0, writer: String(x4[1] || "") } : null;
      const vers = new Map(Object.entries(m3.vers).map(([k4, x4]) => [k4, ver(x4)]).filter(([, x4]) => x4));
      const base = new Map(Object.entries(m3.base || {}).map(([k4, x4]) => [k4, ver(x4)]).filter(([, x4]) => x4));
      return { doc, vers, base, parts: Array.isArray(m3.parts) ? m3.parts : [] };
    } catch {
      return null;
    }
  }
  function writeMirror(bases) {
    if (!useSiteStorage()) return;
    const vers = {}, base = {};
    for (const [k4, v3] of partVer) vers[k4] = [v3.rev, v3.writer];
    for (const [k4, v3] of bases) base[k4] = [v3.rev, v3.writer];
    for (const k4 of Object.keys(vers)) if (!(k4 in base)) base[k4] = vers[k4];
    try {
      const doc = persistable();
      const rev = Math.max(0, ...[...partVer.values()].map((v3) => v3.rev));
      (W3.localStorage || localStorage).setItem(SITE_STORAGE_KEY, serialize({ ...doc, [SAVED_AT]: Date.now(), [REV]: rev, [WRITER]: TAB_WRITER, [MIRROR]: { v: FORMAT, vers, base, parts: sortedParts() } }));
    } catch (e3) {
      logger22.debug("写入 localStorage 镜像失败", e3);
    }
  }
  function applyMirror(m3) {
    if (!m3) return;
    for (const [part, ver] of m3.vers) {
      if (cmpVer(ver, partVer.get(part) || noVer) <= 0) continue;
      if (part === META) applyRemotePart(META, metaContentOf(m3.doc), ver, { parts: m3.parts });
      else applyRemotePart(part, m3.doc.plugins[part], ver, { deleted: m3.doc.plugins[part] === void 0 });
    }
  }
  var SITE_BACKUP_DELAY = 2e3;
  var siteTimer = 0;
  var siteJson = null;
  var lastSiteBody = null;
  function setPart(part, value) {
    const json = serialize(value);
    try {
      return GM2.set(partKey(part), JSON.parse(json));
    } catch {
      return GM2.set(partKey(part), json);
    }
  }
  function planWrites(wrote) {
    const touched = new Set(forceParts);
    if (migrate) {
      touched.add(META);
      for (const n2 of Object.keys(PlainSettings.plugins || {})) touched.add(n2);
    }
    for (const p3 of wrote) for (const part of partsOfPath(p3)) touched.add(part);
    const out = [];
    const order = [...touched].filter((p3) => p3 !== META).concat(touched.has(META) ? [META] : []);
    for (const part of order) {
      const content = persistablePart(part);
      if (part !== META && !knownParts.has(part) && (content === void 0 || content && typeof content === "object" && !Array.isArray(content) && !Object.keys(content).length)) continue;
      if (part !== META && !knownParts.has(part)) {
        knownParts.add(part);
        watchPart(part);
      }
      out.push({ part, content });
    }
    if (!touched.has(META) && bodyOf(META, persistablePart(META)) !== lastBody.get(META)) out.push({ part: META, content: persistablePart(META) });
    return out.filter((w4) => forceParts.has(w4.part) || bodyOf(w4.part, w4.content) !== lastBody.get(w4.part));
  }
  function writeOne(w4, wrote) {
    const prev = partVer.get(w4.part) || noVer;
    const ver = { rev: prev.rev + 1, writer: TAB_WRITER };
    const meta = { [REV]: ver.rev, [WRITER]: ver.writer };
    let value;
    if (w4.part === META) value = { ...w4.content, ...meta, [SAVED_AT]: Date.now(), $v: FORMAT, $parts: sortedParts() };
    else if (w4.content === void 0) value = { ...meta, $deleted: true };
    else if (w4.content && typeof w4.content === "object" && !Array.isArray(w4.content)) value = { ...w4.content, ...meta };
    else value = { $value: w4.content, ...meta };
    const r3 = setPart(w4.part, value);
    const base = w4.part === META ? (() => {
      try {
        return JSON.parse(lastBody.get(META) || "null", reviver);
      } catch {
        return null;
      }
    })() : (() => {
      const b3 = lastBody.get(w4.part);
      if (!b3 || b3 === "$deleted") return null;
      try {
        return JSON.parse(b3, reviver);
      } catch {
        return null;
      }
    })();
    const commit = () => {
      partVer.set(w4.part, ver);
      lastBody.set(w4.part, bodyOf(w4.part, w4.content));
      forceParts.delete(w4.part);
      const mine2 = wrote.filter((p3) => partsOfPath(p3).includes(w4.part));
      const stored = w4.content === void 0 ? void 0 : JSON.parse(serialize({ v: w4.content }), reviver).v;
      inflight.set(w4.part, { ver, base, paths: new Map(mine2.map((p3) => [p3, stored === void 0 ? null : getRel(stored, relOf(w4.part, p3)) ?? null])) });
      return { part: w4.part, ver, prev };
    };
    return { r: r3, commit };
  }
  function armVerify() {
    clearTimeout(verifyTimer);
    verifyTimer = setTimeout(async () => {
      verifyTimer = 0;
      for (const [part, fl] of [...inflight]) {
        const r3 = await awaitMaybe(readPart(part));
        if (inflight.get(part) !== fl) continue;
        if (!r3 || r3.ver.writer === TAB_WRITER && r3.ver.rev === fl.ver.rev) {
          inflight.delete(part);
          continue;
        }
        applyRemotePart(part, r3.deleted ? void 0 : r3.content, r3.ver, { parts: r3.parts, deleted: r3.deleted });
        if (inflight.get(part) === fl && r3.ver.rev > fl.ver.rev) inflight.delete(part);
      }
      if (!inflight.size) reasserts = 0;
    }, VERIFY_MS);
  }
  async function refreshFromStores() {
    applyMirror(readMirror());
    if (!GM2.get) return;
    for (const part of [META, ...knownParts]) {
      const r3 = await awaitMaybe(readPart(part));
      if (r3 && cmpVer(r3.ver, partVer.get(part) || noVer) > 0) applyRemotePart(part, r3.deleted ? void 0 : r3.content, r3.ver, { parts: r3.parts, deleted: r3.deleted });
    }
  }
  function noteSiteBackup() {
    if (!useSiteStorage()) return;
    let body;
    try {
      body = serialize(persistable());
    } catch {
      return;
    }
    if (body === lastSiteBody) return;
    const rev = Math.max(0, ...[...partVer.values()].map((v3) => v3.rev));
    siteJson = { body, json: serialize({ ...persistable(), [SAVED_AT]: Date.now(), [REV]: rev, [WRITER]: TAB_WRITER }) };
  }
  var pendingSave = false;
  var saving = null;
  var saveAgain = false;
  var flushWanted = false;
  function saveNow({ flushBackup = false } = {}) {
    if (flushBackup) flushWanted = true;
    if (saving) {
      saveAgain = true;
      return saving;
    }
    saving = (async () => {
      try {
        do {
          saveAgain = false;
          await saveOnce();
        } while (saveAgain);
        if (flushWanted) {
          flushWanted = false;
          await flushSiteBackup();
        }
      } finally {
        saving = null;
      }
    })();
    return saving;
  }
  async function saveOnce() {
    if (!ready) return;
    if (!PlainSettings.plugins || Object.keys(PlainSettings.plugins).length === 0) return;
    pendingSave = false;
    await withLock(async (locked2) => {
      if (locked2) {
        post({ t: "begin" });
        await waitOpenWriters();
      }
      try {
        await refreshFromStores();
        writeBootSnapshot();
        const wrote = [...dirty];
        dirty.clear();
        let plan;
        try {
          plan = planWrites(wrote);
        } catch (e3) {
          logger22.warn("设置序列化失败", e3);
          for (const p3 of wrote) dirty.add(p3);
          return;
        }
        const done = [], bases = /* @__PURE__ */ new Map();
        if (GM2.set) {
          for (const w4 of plan) {
            let job;
            try {
              job = writeOne(w4, wrote);
              if (job.r && typeof job.r.then === "function") await job.r;
            } catch (e3) {
              logger22.warn("写入设置失败", e3);
              for (const p3 of wrote) if (partsOfPath(p3).includes(w4.part)) dirty.add(p3);
              pendingSave = true;
              continue;
            }
            const c3 = job.commit();
            bases.set(c3.part, c3.prev);
            done.push(c3);
          }
        }
        if (done.length) {
          migrate = false;
          writeMirror(bases);
          post({ t: "done", parts: done.map((c3) => {
            const content = persistablePart(c3.part);
            return { part: c3.part, ver: c3.ver, body: content === void 0 ? null : serialize(content), deleted: c3.part !== META && content === void 0, parts: c3.part === META ? sortedParts() : void 0 };
          }) });
          armVerify();
        } else if (locked2) post({ t: "done", parts: [] });
        noteSiteBackup();
      } catch (e3) {
        if (locked2) post({ t: "done", parts: [] });
        throw e3;
      }
    });
    if (siteJson && !siteTimer) siteTimer = setTimeout(() => {
      flushSiteBackup();
    }, SITE_BACKUP_DELAY);
  }
  function flushSync() {
    if (!ready || !GM2.set) return;
    const wrote = [...dirty];
    dirty.clear();
    pendingSave = false;
    let plan;
    try {
      plan = planWrites(wrote);
    } catch {
      return;
    }
    const bases = /* @__PURE__ */ new Map(), done = [];
    for (const w4 of plan) {
      try {
        const job = writeOne(w4, wrote);
        if (job.r && typeof job.r.then === "function") job.r.catch(() => {
        });
        const c3 = job.commit();
        bases.set(c3.part, c3.prev);
        done.push(c3);
      } catch (e3) {
        logger22.warn("写入设置失败", e3);
      }
    }
    if (done.length) {
      writeMirror(bases);
      post({ t: "done", parts: done.map((c3) => {
        const content = persistablePart(c3.part);
        return { part: c3.part, ver: c3.ver, body: content === void 0 ? null : serialize(content), deleted: c3.part !== META && content === void 0, parts: c3.part === META ? sortedParts() : void 0 };
      }) });
    }
    noteSiteBackup();
    flushSiteBackup();
  }
  async function flushSiteBackup() {
    clearTimeout(siteTimer);
    siteTimer = 0;
    const pending3 = siteJson;
    siteJson = null;
    if (!pending3) return;
    try {
      await idbSet(SITE_STORAGE_KEY, pending3.json);
      lastSiteBody = pending3.body;
    } catch (e3) {
      logger22.debug("写入 IndexedDB 备份失败", e3);
    }
  }
  var debouncedSave = debounce(() => {
    saveNow();
  }, 100);
  var scheduleSave = Object.assign(() => {
    pendingSave = true;
    debouncedSave();
  }, { cancel: () => debouncedSave.cancel() });
  function installUnloadSave() {
    const flush3 = () => {
      if (!pendingSave && !siteJson && !dirty.size) return;
      scheduleSave.cancel();
      flushSync();
    };
    W3.addEventListener("beforeunload", flush3);
    W3.addEventListener("pagehide", flush3);
  }
  var watched = /* @__PURE__ */ new Set();
  function watchPart(part) {
    if (!syncInstalled || !GM2.addListener || watched.has(part)) return;
    watched.add(part);
    try {
      GM2.addListener(partKey(part), (_name, _old, value, remote) => {
        if (!remote) return;
        const r3 = parsePart(value);
        if (!r3) return;
        applyRemotePart(part, r3.deleted ? void 0 : r3.content, r3.ver, { parts: r3.parts, deleted: r3.deleted });
      });
    } catch (e3) {
      logger22.debug("监听脚本管理器存储失败", e3);
    }
  }
  function catchUpPart(part) {
    const r3 = readPart(part);
    if (!r3 || typeof r3.then === "function") {
      if (r3) r3.then((x4) => {
        if (x4 && cmpVer(x4.ver, partVer.get(part) || noVer) > 0) applyRemotePart(part, x4.deleted ? void 0 : x4.content, x4.ver, { parts: x4.parts, deleted: x4.deleted });
      });
      return;
    }
    if (cmpVer(r3.ver, partVer.get(part) || noVer) > 0) applyRemotePart(part, r3.deleted ? void 0 : r3.content, r3.ver, { parts: r3.parts, deleted: r3.deleted });
  }
  var syncInstalled = false;
  function installCrossTabSync() {
    if (syncInstalled) return;
    syncInstalled = true;
    getChannel();
    for (const part of [META, ...knownParts]) {
      watchPart(part);
      catchUpPart(part);
    }
    if (useSiteStorage()) {
      W3.addEventListener("storage", (e3) => {
        if (e3.key !== SITE_STORAGE_KEY || e3.newValue == null) return;
        applyMirror(readMirror());
      });
    }
  }

  // .build-deps/UserscriptPP/core/lib/net.js
  var CONNECT = typeof define_USPP_CONNECT_default !== "undefined" ? define_USPP_CONNECT_default : ["*"];
  var allowedHosts = () => CONNECT.slice();
  function hostAllowed(host2, list2 = CONNECT) {
    const hn2 = String(host2 || "").toLowerCase();
    if (!hn2) return false;
    const self = (() => {
      try {
        return W3.location.hostname.toLowerCase();
      } catch {
        return "";
      }
    })();
    if (hn2 === self) return true;
    return list2.some((raw2) => {
      const h5 = String(raw2).toLowerCase();
      return h5 === "*" || h5 === "self" && hn2 === self || hn2 === h5 || hn2.endsWith("." + h5);
    });
  }
  var blocked = [];
  var blockedRequests = () => blocked.slice();
  function denyReason(url, plugin, pluginHosts) {
    let u3, base;
    try {
      base = W3.location.href;
    } catch {
    }
    try {
      u3 = new URL(url, base);
    } catch {
      return `invalid URL: ${String(url).slice(0, 100)}`;
    }
    if (!/^https?:$/.test(u3.protocol)) return `only http(s) URLs are allowed (${u3.protocol})`;
    const host2 = u3.hostname;
    let why = null;
    if (!hostAllowed(host2)) why = `${host2} is not in this script's allowed hosts (${CONNECT.join(", ") || "none"})`;
    else if (plugin && pluginHosts && !hostAllowed(host2, pluginHosts)) why = `${host2} is not in ${plugin}'s declared hosts (${pluginHosts.join(", ") || "none"})`;
    if (why) {
      if (blocked.length >= 50) blocked.shift();
      blocked.push({ host: host2, plugin: plugin || null, at: (/* @__PURE__ */ new Date()).toISOString() });
    }
    return why;
  }
  function fetchExternalFor(plugin, hosts2) {
    const list2 = Array.isArray(hosts2) ? hosts2.map(String) : null;
    return (url, opts) => request(url, opts, plugin, list2);
  }
  function fetchExternal(url, opts) {
    return request(url, opts, null, null);
  }
  function request(url, { timeout = 3e4 } = {}, plugin, pluginHosts) {
    const why = denyReason(url, plugin, pluginHosts);
    if (why) return Promise.reject(new Error(`Request blocked: ${why}`));
    if (!GM2.xhr) return W3.fetch(url);
    return new Promise((resolve, reject) => {
      GM2.xhr({
        method: "GET",
        url,
        timeout,
        responseType: "text",
        onload: (r3) => {
          const headers = new Headers();
          for (const line of String(r3.responseHeaders || "").split(/\r?\n/)) {
            const i3 = line.indexOf(":");
            if (i3 > 0) {
              try {
                headers.append(line.slice(0, i3).trim(), line.slice(i3 + 1).trim());
              } catch {
              }
            }
          }
          const status = r3.status || 200;
          const body = status === 204 || status === 304 ? null : r3.responseText ?? r3.response ?? "";
          try {
            resolve(new Response(body, { status: status < 200 || status > 599 ? 200 : status, statusText: r3.statusText || "", headers }));
          } catch (e3) {
            reject(e3);
          }
        },
        onerror: () => reject(new Error("网络错误")),
        ontimeout: () => reject(new Error("请求超时")),
        onabort: () => reject(new Error("请求被中止"))
      });
    });
  }

  // .build-deps/UserscriptPP/core/lib/bridge.js
  var allowed = /* @__PURE__ */ new Map();
  var resolvers = /* @__PURE__ */ new Map();
  var pluginResolver = () => null;
  var facades = /* @__PURE__ */ new Map();
  var boundCache = /* @__PURE__ */ new WeakMap();
  var SELF_REF = /\$self\.([A-Za-z_$][\w$]*)/g;
  var pluginSelfKey = (name) => `plugin:${name}`;
  function allowSelfRefs(key, code) {
    if (typeof code !== "string") return;
    let set = allowed.get(key);
    for (const m3 of code.matchAll(SELF_REF)) {
      if (!set) allowed.set(key, set = /* @__PURE__ */ new Set());
      set.add(m3[1]);
    }
  }
  function setPluginResolver(fn2) {
    pluginResolver = typeof fn2 === "function" ? fn2 : () => null;
  }
  var pluginDead = () => false;
  function setPluginDeadCheck(fn2) {
    pluginDead = typeof fn2 === "function" ? fn2 : () => false;
  }
  var PASS = (a3) => a3;
  var deadHits = /* @__PURE__ */ new Map();
  var deadSelfHits = () => Object.fromEntries(deadHits);
  function setSelfTarget(key, getTarget) {
    resolvers.set(key, getTarget);
  }
  var invoke = (t3, fn2, a3) => fn2.apply(t3, a3);
  function setSelfInvoker(fn2) {
    invoke = typeof fn2 === "function" ? fn2 : (t3, f3, a3) => f3.apply(t3, a3);
  }
  var targetOf = (key) => key.startsWith("plugin:") ? pluginResolver(key.slice(7)) : resolvers.get(key)?.() ?? null;
  function bound(target2, fn2) {
    let byFn = boundCache.get(target2);
    if (!byFn) boundCache.set(target2, byFn = /* @__PURE__ */ new Map());
    let b3 = byFn.get(fn2);
    if (!b3) byFn.set(fn2, b3 = function(...a3) {
      return invoke(target2, fn2, a3);
    });
    return b3;
  }
  function selfFacade(key) {
    let f3 = facades.get(key);
    if (f3) return f3;
    f3 = new Proxy(Object.freeze(/* @__PURE__ */ Object.create(null)), {
      get(_3, prop) {
        if (typeof prop !== "string" || !allowed.get(key)?.has(prop)) return void 0;
        const t3 = targetOf(key);
        if (!t3) return void 0;
        const v3 = t3[prop];
        if (key.startsWith("plugin:") && pluginDead(t3)) {
          deadHits.set(t3.name, (deadHits.get(t3.name) || 0) + 1);
          const fb = t3.selfFallback && Object.prototype.hasOwnProperty.call(t3.selfFallback, prop) ? t3.selfFallback[prop] : void 0;
          if (typeof v3 === "function") return typeof fb === "function" ? fb : PASS;
          return fb;
        }
        return typeof v3 === "function" ? bound(t3, v3) : v3;
      },
      has(_3, prop) {
        return typeof prop === "string" && !!allowed.get(key)?.has(prop);
      },
      set() {
        return false;
      },
      defineProperty() {
        return false;
      },
      deleteProperty() {
        return false;
      },
      setPrototypeOf() {
        return false;
      }
    });
    facades.set(key, f3);
    return f3;
  }
  var bridge = /* @__PURE__ */ Object.create(null);
  Object.defineProperties(bridge, {
    scriptId: { value: SCRIPT_ID, enumerable: true },
    version: { value: VERSION, enumerable: true },
    // bridge.plugins[名字] -> 该插件的门面(补丁里 $self 展开成这个)
    plugins: { enumerable: true, value: new Proxy(Object.freeze(/* @__PURE__ */ Object.create(null)), { get: (_3, name) => typeof name === "string" ? selfFacade(pluginSelfKey(name)) : void 0, set: () => false, defineProperty: () => false }) },
    site: { enumerable: true, value: Object.freeze({ get settingsHost() {
      return selfFacade("settingsHost");
    } }) },
    // 编译用的临时槽:内联 <script> 把编译结果放进来,compile() 立刻取走
    [Symbol.for("uspp.bloom.compiled")]: { value: /* @__PURE__ */ Object.create(null) }
  });
  function installBridge(W4, api) {
    if (false) Object.defineProperty(bridge, "api", { value: api });
    Object.preventExtensions(bridge);
    Object.defineProperty(W4, INSTANCE_KEY, { value: bridge, writable: false, configurable: true, enumerable: false });
  }

  // .build-deps/UserscriptPP/core/lib/patches.js
  var logger23 = new Logger("Patcher", "#c4b5fd");
  var IDENT = "(?:[A-Za-z_$][\\w$]*)";
  function expandIdent(source) {
    let out = "";
    for (let i3 = 0; i3 < source.length; i3++) {
      const c3 = source[i3];
      if (c3 === "\\") {
        const n2 = source[i3 + 1];
        if (n2 === "i") out += IDENT;
        else out += c3 + (n2 ?? "");
        i3++;
      } else out += c3;
    }
    return out;
  }
  function canonicalizeRegex(re) {
    if (!(re instanceof RegExp)) return re;
    if (re.$$uspp_bloom_Canonical) return re;
    const expanded = new RegExp(expandIdent(re.source), re.flags);
    const original = re.toString();
    Object.defineProperty(expanded, "toString", { value: () => original, configurable: true });
    Object.defineProperty(expanded, "$$uspp_bloom_Canonical", { value: true });
    return expanded;
  }
  function canonicalizeFind(find2) {
    if (Array.isArray(find2)) return find2.map(canonicalizeRegex);
    return canonicalizeRegex(find2);
  }
  function matchesOne(code, f3) {
    if (typeof f3 === "string") return code.includes(f3);
    if (f3 instanceof RegExp) {
      f3.lastIndex = 0;
      return f3.test(code);
    }
    return false;
  }
  function matchesFind(code, find2) {
    if (Array.isArray(find2)) return find2.length > 0 && find2.every((f3) => matchesOne(code, f3));
    return matchesOne(code, find2);
  }
  var describeFind = (find2) => Array.isArray(find2) ? find2.map(String).join(" & ") : String(find2);
  var selfExpr = (name) => `${INSTANCE_EXPR}.plugins[${JSON.stringify(name)}]`;
  var pluginSelf = (name) => ({ key: pluginSelfKey(name), expr: selfExpr(name) });
  function canonicalizeReplacement(r3, pluginName, self = pluginSelf(pluginName)) {
    const match = canonicalizeRegex(r3.match);
    let replace = r3.replace;
    if (typeof replace === "string") {
      if (false) {
        const refs = [...replace.matchAll(/\$(\d+)/g)].map((m3) => +m3[1]);
        const max = refs.length ? Math.max(...refs) : 0;
        if (max > countGroups(match)) logger23.warn(`${pluginName}: 替换引用了 $${max},但 match 只有 ${countGroups(match)} 个捕获组`, String(match));
      }
      allowSelfRefs(self.key, replace);
      replace = replace.replaceAll("$self", self.expr);
    } else if (typeof replace === "function") {
      const fn2 = replace;
      replace = (...args) => {
        const out = String(fn2(...args));
        allowSelfRefs(self.key, out);
        return out.replaceAll("$self", self.expr);
      };
    }
    return { ...r3, match, replace };
  }
  var seq = 0;
  function canonicalizePatch(patch2, pluginName, checkOnly = false, self) {
    const reps = Array.isArray(patch2.replacement) ? patch2.replacement : patch2.replacement ? [patch2.replacement] : [];
    return {
      id: ++seq,
      plugin: pluginName,
      find: canonicalizeFind(patch2.find),
      rawFind: patch2.find,
      replacement: reps.map((r3) => canonicalizeReplacement(r3, pluginName, self)),
      all: !!patch2.all,
      group: !!patch2.group,
      noWarn: !!patch2.noWarn,
      predicate: patch2.predicate,
      checkOnly,
      consumed: false
    };
  }
  function runPredicate(pred, label) {
    if (typeof pred !== "function") return true;
    try {
      return !!pred();
    } catch (e3) {
      logger23.error(`${label} 的 predicate 抛出异常`, e3);
      return false;
    }
  }
  function requiredLiteral(re) {
    if (!(re instanceof RegExp) || re.flags.includes("i")) return null;
    const src = re.source;
    let best = "", run = "", depth = 0;
    const flush3 = () => {
      if (run.length > best.length) best = run;
      run = "";
    };
    for (let i3 = 0; i3 < src.length; i3++) {
      const c3 = src[i3];
      if (c3 === "\\") {
        const n2 = src[i3 + 1];
        i3++;
        if (n2 === void 0) break;
        if (depth === 0 && /[^\w]/.test(n2)) {
          if ("?*{".includes(src[i3 + 1])) flush3();
          else run += n2;
        } else {
          if (depth === 0) flush3();
          const skip = { x: /^[0-9a-fA-F]{0,2}/, u: /^(\{[^}]*\}|[0-9a-fA-F]{0,4})/, c: /^[A-Za-z]?/, k: /^<[^>]*>/, p: /^\{[^}]*\}/, P: /^\{[^}]*\}/ }[n2] ?? (/\d/.test(n2) ? /^\d*/ : null);
          if (skip) i3 += skip.exec(src.slice(i3 + 1))[0].length;
        }
        continue;
      }
      if (c3 === "[") {
        flush3();
        for (i3++; i3 < src.length && src[i3] !== "]"; i3++) if (src[i3] === "\\") i3++;
        continue;
      }
      if (c3 === "(") {
        if (depth === 0) flush3();
        depth++;
        continue;
      }
      if (c3 === ")") {
        depth = Math.max(0, depth - 1);
        continue;
      }
      if (depth > 0) continue;
      if (c3 === "|") return null;
      if (c3 === "?" || c3 === "*" || c3 === "{") {
        run = run.slice(0, -1);
        flush3();
        if (c3 === "{") {
          while (i3 < src.length && src[i3] !== "}") i3++;
        }
        continue;
      }
      if (c3 === "+") {
        flush3();
        continue;
      }
      if (c3 === "." || c3 === "^" || c3 === "$") {
        flush3();
        continue;
      }
      run += c3;
    }
    flush3();
    return best.length >= 3 ? best : null;
  }
  function literalOfFind(find2) {
    const one = (f3) => typeof f3 === "string" ? f3.length ? f3 : null : requiredLiteral(f3);
    if (!Array.isArray(find2)) return one(find2);
    let best = null;
    for (const f3 of find2) {
      const l3 = one(f3);
      if (l3 && (!best || l3.length > best.length)) best = l3;
    }
    return best;
  }
  var escapeRe = (s3) => s3.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  var prefilters = /* @__PURE__ */ new WeakMap();
  function prefilterOf(patchList) {
    let pf = prefilters.get(patchList);
    if (pf && pf.length === patchList.length) return pf;
    const members = /* @__PURE__ */ new Set(), lits = /* @__PURE__ */ new Set();
    for (const p3 of patchList) {
      const lit = literalOfFind(p3.find);
      if (!lit) continue;
      members.add(p3);
      lits.add(lit);
    }
    pf = { length: patchList.length, members, re: lits.size ? new RegExp([...lits].map(escapeRe).join("|")) : null };
    prefilters.set(patchList, pf);
    return pf;
  }
  function applyPatches(moduleId, source, patchList, stats2) {
    let code = source;
    const appliedPlugins = /* @__PURE__ */ new Set();
    const results = [];
    const mismatches = [];
    const pf = prefilterOf(patchList);
    const skipMembers = !!pf.re && !pf.re.test(source);
    for (const p3 of patchList) {
      if (p3.consumed) continue;
      if (skipMembers && code === source && pf.members.has(p3)) continue;
      if (!runPredicate(p3.predicate, p3.plugin)) continue;
      let hit;
      const t0 = false ? now() : 0;
      try {
        hit = matchesFind(code, p3.find);
      } catch (e3) {
        logger23.error(`${p3.plugin}: find 出错`, e3);
        continue;
      }
      if (false) p3.ms = (p3.ms || 0) + (now() - t0);
      if (!hit) continue;
      if (!p3.all) p3.consumed = true;
      if (p3.checkOnly) {
        for (const r3 of p3.replacement) {
          if (!matchesOne(code, r3.match)) mismatches.push({ plugin: p3.plugin, find: describeFind(p3.rawFind), match: String(r3.match), moduleId });
        }
        continue;
      }
      const before = code;
      const statuses = [];
      let failed2 = false;
      for (const r3 of p3.replacement) {
        if (!runPredicate(r3.predicate, p3.plugin)) {
          statuses.push({ match: String(r3.match), status: "skipped" });
          continue;
        }
        try {
          if (r3.match instanceof RegExp) r3.match.lastIndex = 0;
          const next = code.replace(r3.match, r3.replace);
          if (next === code) {
            statuses.push({ match: String(r3.match), status: "noEffect" });
            stats2.noEffect++;
            failed2 = true;
            if (!p3.noWarn && !r3.noWarn) logger23.warn(`${p3.plugin}: 替换无效果(模块 ${moduleId})`, describeFind(p3.rawFind), String(r3.match));
          } else {
            code = next;
            statuses.push({ match: String(r3.match), status: "applied" });
          }
        } catch (e3) {
          statuses.push({ match: String(r3.match), status: "error", error: String(e3) });
          stats2.errors++;
          failed2 = true;
          logger23.error(`${p3.plugin}: 替换出错(模块 ${moduleId})`, describeFind(p3.rawFind), e3);
        }
      }
      if (p3.group && failed2) {
        code = before;
        for (const s3 of statuses) if (s3.status === "applied" || s3.status === "noEffect") s3.status = "reverted";
        if (!p3.noWarn) logger23.warn(`${p3.plugin}: 成组补丁未全部生效,已撤销(模块 ${moduleId})`, describeFind(p3.rawFind));
      }
      const appliedCount = statuses.filter((s3) => s3.status === "applied").length;
      if (appliedCount) appliedPlugins.add(p3.plugin);
      results.push({ plugin: p3.plugin, find: describeFind(p3.rawFind), moduleId, replacements: statuses });
    }
    return { code, applied: [...appliedPlugins], results, mismatches };
  }

  // .build-deps/UserscriptPP/core/lib/turbopack.js
  var logger24 = new Logger("Turbopack", "#93c5fd");
  var fnToString = Function.prototype.toString;
  var META2 = Symbol.for("uspp.bloom.factory");
  var patches = [];
  var patchResults = [];
  var patchStats = { applied: 0, bypassed: 0, noEffect: 0, errors: 0, runtimeFallbacks: 0, patchedModules: /* @__PURE__ */ new Set(), injectionFallbacks: /* @__PURE__ */ new Set() };
  var checkOnlyMismatches = [];
  var moduleCache = /* @__PURE__ */ new Map();
  var factories = /* @__PURE__ */ new Map();
  var chunkPaths = /* @__PURE__ */ new Set();
  var wrapperOf = /* @__PURE__ */ new WeakMap();
  var wrappers = /* @__PURE__ */ new WeakSet();
  var metaById = /* @__PURE__ */ new Map();
  var loadListeners = /* @__PURE__ */ new Set();
  var cacheVersion = 0;
  var getCacheVersion = () => cacheVersion;
  var resetVersion = 0;
  var getResetVersion = () => resetVersion;
  var runtime = { registry: null, cache: null, ctx: null };
  var hasOwnToString = (f3) => {
    try {
      return Object.prototype.hasOwnProperty.call(f3, "toString");
    } catch {
      return false;
    }
  };
  function isForeignWrapper(f3) {
    try {
      if (!Object.prototype.hasOwnProperty.call(f3, "toString")) return false;
      return fnToString.call(f3) !== String(f3.toString());
    } catch {
      return false;
    }
  }
  var lostListeners = /* @__PURE__ */ new Set();
  var lostModules = /* @__PURE__ */ new Set();
  var onPatchLost = (cb) => {
    lostListeners.add(cb);
    for (const id of lostModules) safeLost(cb, id);
    return () => lostListeners.delete(cb);
  };
  function onPatchBypassed(pluginName, cb) {
    return onPatchLost((id, _plugins, results) => {
      const mine2 = results.filter((r3) => r3.plugin === pluginName);
      if (mine2.length) cb(mine2, id);
    });
  }
  function safeLost(cb, id) {
    if (diag.noFallback) {
      trace("fallback.suppressed", String(id));
      return;
    }
    const meta = metaById.get(id);
    try {
      cb(id, meta ? meta.plugins.slice() : [], meta ? meta.results.filter((r3) => r3.replacements.some((x4) => x4.status === "bypassed")) : []);
    } catch (e3) {
      logger24.error("补丁失效监听者出错", e3);
    }
  }
  var appliedEntries = (meta) => meta.results.flatMap((r3) => r3.replacements.filter((x4) => x4.status === "applied"));
  function markRan(meta) {
    if (meta.ranPatched) return;
    meta.ranPatched = true;
    patchStats.applied += appliedEntries(meta).length;
  }
  function markLost(id, why) {
    if (lostModules.has(id)) return;
    lostModules.add(id);
    const meta = metaById.get(id);
    if (meta) {
      const entries5 = appliedEntries(meta);
      for (const e3 of entries5) {
        e3.status = "bypassed";
        e3.reason = why;
      }
      patchStats.bypassed += entries5.length;
    }
    logger24.warn(`模块 ${id} 的补丁没有生效(${why}),相关插件改用运行时兜底:${meta ? meta.plugins.join(", ") : ""}`);
    trace("patch.lost", { id, why, plugins: meta ? meta.plugins : [] });
    for (const cb of [...lostListeners]) safeLost(cb, id);
  }
  function registerInjectionFallback(pluginName, detail) {
    if (patchStats.injectionFallbacks.has(pluginName)) return;
    patchStats.injectionFallbacks.add(pluginName);
    trace("fallback.enabled", { plugin: pluginName, detail });
    logger24.info(`${pluginName} 的补丁被绕过,已启用运行时兜底${detail ? `(${detail})` : ""}`);
  }
  function checkLostPatches() {
    const c3 = runtime.cache;
    if (!c3) return;
    for (const [id, meta] of metaById) {
      if (meta.ranPatched || lostModules.has(id)) continue;
      const m0 = c3[id];
      if (!(m0 && m0.exports != null)) continue;
      meta.resolve?.();
      if (!meta.patched) continue;
      const m3 = c3[id];
      if (m3 && m3.exports != null && !meta.executing) markLost(id, "被其他脚本的包装绕过");
    }
  }
  var registeredKeys = /* @__PURE__ */ new Set();
  function addPatch(patch2, pluginName, { checkOnly = false, key, self } = {}) {
    if (key) {
      if (registeredKeys.has(key)) return null;
      registeredKeys.add(key);
    }
    if (!runPredicate(patch2.predicate, pluginName)) return null;
    const p3 = canonicalizePatch(patch2, pluginName, checkOnly, self);
    patches.push(p3);
    if (replacedByOther || yieldedTo) queueMicrotask(bypassPending);
    return p3;
  }
  function onModuleLoad(cb) {
    loadListeners.add(cb);
    return () => loadListeners.delete(cb);
  }
  function registerExports(id, exports) {
    if (exports == null) return;
    applyInjections(id, exports);
    if (moduleCache.has(id)) resetVersion++;
    moduleCache.set(id, exports);
    cacheVersion++;
    for (const cb of [...loadListeners]) {
      try {
        cb(exports, id);
      } catch (e3) {
        logger24.error("模块加载监听者出错", e3);
      }
    }
  }
  function rescanRuntimeCache() {
    const c3 = runtime.cache;
    if (!c3) return 0;
    const fresh = [];
    for (const id of Object.keys(c3)) {
      const key = isNaN(+id) ? id : +id;
      if (moduleCache.has(key)) continue;
      const m3 = c3[id];
      if (m3 && !m3.error && m3.exports != null) {
        applyInjections(key, m3.exports);
        moduleCache.set(key, m3.exports);
        fresh.push([key, m3.exports]);
      }
    }
    if (fresh.length) cacheVersion++;
    for (const [key, exports] of fresh) {
      for (const cb of [...loadListeners]) {
        try {
          cb(exports, key);
        } catch (e3) {
          logger24.error("模块加载监听者出错", e3);
        }
      }
    }
    return fresh.length;
  }
  var lastRuntimeCount = -1;
  function syncRuntimeCache() {
    const c3 = runtime.cache;
    if (!c3) return 0;
    let n2;
    try {
      n2 = Object.keys(c3).length;
    } catch {
      return 0;
    }
    if (n2 === lastRuntimeCount) return 0;
    lastRuntimeCount = n2;
    return rescanRuntimeCache();
  }
  var injections = [];
  function sourceOf(id) {
    const f3 = factories.get(id) ?? factories.get(+id) ?? runtime.registry?.get?.(id) ?? runtime.registry?.get?.(+id);
    if (typeof f3 !== "function") return null;
    try {
      const o3 = f3[META2]?.original ?? f3;
      return isForeignWrapper(o3) ? String(o3.toString()) : fnToString.call(o3);
    } catch {
      return null;
    }
  }
  function applyInjection(inj, id, exports) {
    if (inj.removed || inj.targets.has(exports)) return false;
    let added = false;
    for (const [name, get] of Object.entries(inj.exports)) {
      if (name in exports) {
        if (!inj.warned) {
          inj.warned = true;
          logger24.warn(`injectExports:模块 ${id} 已有导出 ${name},不覆盖`);
        }
        continue;
      }
      try {
        Object.defineProperty(exports, name, { get: () => get(exports), enumerable: true, configurable: true });
        inj.added.push([exports, name]);
        added = true;
      } catch (e3) {
        logger24.warn(`injectExports:模块 ${id} 的导出对象不能追加属性`, e3);
      }
    }
    inj.targets.add(exports);
    if (added) inj.modules.add(id);
    return added;
  }
  function applyInjections(id, exports) {
    if (!injections.length || exports == null || typeof exports !== "object" && typeof exports !== "function") return;
    let src;
    for (const inj of injections) {
      if (inj.removed) continue;
      src ??= sourceOf(id) ?? "";
      if (src && matchesFind(src, inj.find)) applyInjection(inj, id, exports);
    }
  }
  function injectExports(find2, exports) {
    const inj = { find: canonicalizeFind(find2), exports: exports || {}, targets: /* @__PURE__ */ new WeakSet(), added: [], modules: /* @__PURE__ */ new Set(), removed: false, warned: false };
    injections.push(inj);
    let changed = false;
    for (const [id] of findInRegistry((src) => matchesFind(src, inj.find))) {
      const ex = moduleCache.get(id) ?? (runtime.cache && runtime.cache[id] && !runtime.cache[id].error ? runtime.cache[id].exports : null);
      if (ex != null && applyInjection(inj, id, ex)) changed = true;
    }
    if (changed) {
      cacheVersion++;
      resetVersion++;
    }
    const undo = () => {
      if (inj.removed) return;
      inj.removed = true;
      for (const [ex, name] of inj.added) {
        try {
          delete ex[name];
        } catch {
        }
      }
      injections.splice(injections.indexOf(inj), 1);
      cacheVersion++;
      resetVersion++;
    };
    undo.modules = inj.modules;
    return undo;
  }
  var COMPILED = Symbol.for("uspp.bloom.compiled");
  function getNonce() {
    const s3 = document.querySelector("script[nonce]");
    return s3 ? s3.nonce || s3.getAttribute("nonce") || "" : "";
  }
  function compile2(id, code, kind = "turbopack") {
    const sourceURL = `
//# sourceURL=uspp:///${kind}/module-${String(id).replace(/[^\w.-]/g, "_")}.js`;
    const ns = W3[INSTANCE_KEY];
    try {
      if (ns && document.documentElement) {
        const bag2 = ns[COMPILED];
        if (!bag2) throw new Error("页面桥上没有编译槽");
        const key = "m" + String(id).replace(/[^\w]/g, "_");
        delete bag2[key];
        const el = document.createElement("script");
        const nonce = getNonce();
        if (nonce) el.nonce = nonce;
        el.textContent = `${INSTANCE_EXPR}[Symbol.for("uspp.bloom.compiled")][${JSON.stringify(key)}]=(${code}
);${sourceURL}`;
        (document.head || document.documentElement).appendChild(el);
        el.remove();
        const fn2 = bag2[key];
        delete bag2[key];
        if (typeof fn2 === "function") return fn2;
      }
    } catch (e3) {
      logger24.debug("内联 script 编译失败,改用 Function", e3);
    }
    const F4 = W3.Function || Function;
    return new F4(`return (${code}
);${sourceURL}`)();
  }
  function captureRuntime(ctx) {
    if (runtime.registry || !ctx || typeof ctx !== "object") return;
    try {
      const proto = Object.getPrototypeOf(ctx);
      const reg = proto && proto.M;
      const cache2 = proto && proto.c;
      if (!(reg instanceof W3.Map || reg instanceof Map) || !cache2 || typeof cache2 !== "object") return;
      runtime.registry = reg;
      runtime.cache = cache2;
      runtime.ctx = ctx;
      trace("runtime.captured", { registry: reg.size, cache: Object.keys(cache2).length });
      if (diag.noRegistry) trace("registry.skipped");
      else hookRegistry(reg);
      rescanRuntimeCache();
    } catch (e3) {
      logger24.error("获取运行时注册表失败", e3);
    }
  }
  var nativeMapSet = Map.prototype.set;
  var seenModule = (id) => metaById.has(id) || metaById.has(String(id)) || metaById.has(+id);
  function hookRegistry(reg) {
    const prevSet = reg.set;
    for (const [id, f3] of reg) {
      if (typeof f3 !== "function" || wrappers.has(f3) || seenModule(id)) continue;
      if (runtime.cache && runtime.cache[id]) {
        if (!factories.has(id)) factories.set(id, f3);
        continue;
      }
      try {
        nativeMapSet.call(reg, id, wrapFactory(id, f3));
        trace("registry.rewrap", id);
      } catch {
      }
    }
    trace("registry.hooked", { size: reg.size });
    reg.set = function(id, f3) {
      count("registry.set");
      if (typeof f3 === "function" && !wrappers.has(f3) && !seenModule(id)) {
        f3 = wrapFactory(id, f3);
        trace("registry.wrapOnSet", id);
      }
      return prevSet.call(this, id, f3);
    };
  }
  var TURBOPACK_ADAPTER = {
    kind: "turbopack",
    capture: (a3) => captureRuntime(a3[0]),
    exportsOf: (a3) => a3[1] && a3[1].exports,
    fresh: (self, original, a3) => runOriginalFresh(self, original, a3[0], a3[1], a3[2], a3)
  };
  function wrapFactory(id, original, adapter = TURBOPACK_ADAPTER) {
    if (wrappers.has(original)) return original;
    const existing = wrapperOf.get(original);
    if (existing) return existing;
    if (!factories.has(id)) factories.set(id, original);
    const lazy = hasOwnToString(original);
    let foreign = false;
    let source = null;
    let resolved = false;
    trace("factory.wrap", { id, lazy });
    const meta = { id, original, patched: false, plugins: [], results: [], code: null, compiled: null, compileFailed: false, deferred: false, ranPatched: false, executing: false };
    const resolve = () => {
      if (resolved) return;
      resolved = true;
      try {
        if (lazy) {
          const own = String(original.toString());
          foreign = own !== fnToString.call(original);
          source = own;
        } else source = fnToString.call(original);
      } catch {
      }
      if (!source) return;
      if (adapter.normalize) source = adapter.normalize(source);
      const res = applyPatches(id, source, patches, patchStats);
      if (res.results.length) patchResults.push(...res.results);
      if (res.mismatches.length) checkOnlyMismatches.push(...res.mismatches);
      if (res.code !== source) {
        meta.patched = true;
        meta.results = res.results;
        meta.plugins = res.applied;
        meta.code = res.code;
        patchStats.patchedModules.add(id);
        meta.deferred = foreign;
      }
    };
    meta.resolve = resolve;
    if (!lazy) resolve();
    const wrapper = function(a0, a1, a22) {
      adapter.capture(arguments);
      resolve();
      trace("factory.run", { id, patched: meta.patched, deferred: meta.deferred });
      let fn2 = original;
      if (meta.patched && meta.deferred) {
        markLost(id, "内层是其他脚本的包装");
      } else if (meta.patched && !meta.compileFailed) {
        if (!meta.compiled) {
          try {
            meta.compiled = compile2(id, meta.code, adapter.kind);
          } catch (e3) {
            meta.compileFailed = true;
            patchStats.errors++;
            logger24.error(`模块 ${id} 补丁后编译失败,改用原始代码(${meta.plugins.join(", ")})`, e3);
          }
        }
        if (meta.compiled) fn2 = meta.compiled;
        else markLost(id, "编译失败");
      }
      let ret;
      meta.executing = true;
      try {
        ret = fn2.apply(this, arguments);
        if (fn2 !== original) markRan(meta);
      } catch (e3) {
        if (fn2 === original) throw e3;
        meta.ranPatched = false;
        markLost(id, "运行出错");
        patchStats.runtimeFallbacks++;
        logger24.error(`模块 ${id} 补丁后运行出错,改用原始代码重新执行(${meta.plugins.join(", ")})`, e3);
        ret = adapter.fresh(this, original, arguments);
      } finally {
        meta.executing = false;
      }
      try {
        registerExports(id, adapter.exportsOf(arguments));
      } catch (e3) {
        logger24.error(e3);
      }
      return ret;
    };
    Object.defineProperty(wrapper, "toString", { value: () => {
      resolve();
      return source != null ? source : fnToString.call(original);
    }, configurable: true, writable: true });
    Object.defineProperty(wrapper, "name", { value: original.name, configurable: true });
    Object.defineProperty(wrapper, META2, { value: meta });
    wrappers.add(wrapper);
    wrapperOf.set(original, wrapper);
    if (!metaById.has(id)) metaById.set(id, meta);
    return wrapper;
  }
  function runOriginalFresh(self, original, ctx, mod, exp, args) {
    try {
      if (mod && ctx && typeof ctx === "object") {
        const fresh = {};
        mod.exports = fresh;
        mod.namespaceObject = void 0;
        mod.error = void 0;
        const Ctor = Object.getPrototypeOf(ctx).constructor;
        const freshCtx = new Ctor(mod, fresh);
        return original.call(self, freshCtx, mod, fresh);
      }
    } catch (e3) {
      if (!(e3 instanceof TypeError)) throw e3;
    }
    return original.apply(self, args);
  }
  function getPatchedCode(id) {
    const meta = metaById.get(id) ?? metaById.get(+id) ?? metaById.get(String(id));
    meta?.resolve?.();
    return meta && meta.patched ? meta.code : null;
  }
  function chunkName(head) {
    try {
      if (typeof head === "string") return head;
      if (head && typeof head.getAttribute === "function") return head.getAttribute("src") || "";
      if (head && typeof head.src === "string") return head.src;
    } catch {
    }
    return "";
  }
  var seenChunks = /* @__PURE__ */ new WeakSet();
  function handleChunk(chunk) {
    if (!Array.isArray(chunk) || seenChunks.has(chunk)) return;
    seenChunks.add(chunk);
    const name = chunkName(chunk[0]);
    if (name) chunkPaths.add(name);
    trace("chunk", { name, length: chunk.length });
    let ids = [];
    for (let i3 = 1; i3 < chunk.length; i3++) {
      const v3 = chunk[i3];
      if (typeof v3 === "function") {
        if (ids.length) {
          if (diag.noOwnWrap || diag.noForeignWrap && hasOwnToString(v3)) {
            if (!factories.has(ids[0])) factories.set(ids[0], v3);
            trace("factory.foreignLeft", ids[0]);
          } else {
            try {
              chunk[i3] = wrapFactory(ids[0], v3);
            } catch (e3) {
              logger24.error("包装工厂失败", e3);
            }
          }
        }
        ids = [];
      } else if (typeof v3 === "number" || typeof v3 === "string") {
        ids.push(v3);
      } else {
        ids = [];
      }
    }
  }
  var instrumented = /* @__PURE__ */ new WeakSet();
  var pushWrapperOf = /* @__PURE__ */ new WeakMap();
  var chainedPushOf = /* @__PURE__ */ new WeakMap();
  var pushCalls = 0;
  var isNativePush = (f3) => {
    try {
      return f3 === Array.prototype.push || f3 === W3.Array?.prototype?.push;
    } catch {
      return false;
    }
  };
  var probed = 0;
  function instrument(value, { existing = false } = {}) {
    if (!value || typeof value !== "object" && typeof value !== "function" || instrumented.has(value)) return value;
    const origPush = value.push;
    const after = diag.pushAfter || existing && Array.isArray(value) && typeof origPush === "function" && !isNativePush(origPush);
    if (after) trace("push.after", { existing, array: Array.isArray(value) });
    if (Array.isArray(value)) {
      for (const c3 of value) handleChunk(c3);
    }
    if (typeof origPush === "function") {
      const mine2 = function(...chunks) {
        pushCalls++;
        count("push");
        try {
          const outer = value.push;
          if (outer !== mine2) chainedPushOf.set(value, outer);
        } catch {
        }
        if (diag.noRead) return origPush.apply(this, chunks);
        if (diag.probeChunks && probed < 5) {
          probed++;
          const desc = (c3) => {
            try {
              return [0, 1, 2].map((i3) => {
                const d3 = Object.getOwnPropertyDescriptor(c3, i3);
                return d3 ? "get" in d3 ? "get" : typeof d3.value : "none";
              });
            } catch (e3) {
              return "err:" + e3.message;
            }
          };
          trace("chunk.probe", { phase: Array.isArray(value) ? "array" : "runtime", after, n: chunks.length, isArray: chunks.map((c3) => Array.isArray(c3)), desc: chunks.map(desc), protoNative: chunks.map((c3) => {
            try {
              return Object.getPrototypeOf(c3) === Array.prototype;
            } catch {
              return null;
            }
          }) });
        }
        if (after) {
          const r3 = origPush.apply(this, chunks);
          for (const c3 of chunks) {
            try {
              handleChunk(c3);
            } catch (e3) {
              logger24.error("处理分块失败", e3);
            }
          }
          return r3;
        }
        for (const c3 of chunks) {
          try {
            handleChunk(c3);
          } catch (e3) {
            logger24.error("处理分块失败", e3);
          }
        }
        return origPush.apply(this, chunks);
      };
      try {
        value.push = mine2;
      } catch (e3) {
        logger24.warn("无法包装 TURBOPACK.push", e3);
      }
      if (value.push === mine2) pushWrapperOf.set(value, mine2);
    }
    instrumented.add(value);
    return value;
  }
  var installed2 = false;
  var ourGetter = null;
  var yieldedTo = null;
  function installInterceptor() {
    if (installed2) return;
    installed2 = true;
    const desc = Object.getOwnPropertyDescriptor(W3, "TURBOPACK");
    const pre = desc && ("get" in desc || "set" in desc) ? "TURBOPACK 已是别的脚本装的访问器" : desc && Array.isArray(desc.value) && typeof desc.value.push === "function" && !isNativePush(desc.value.push) ? "TURBOPACK.push 已被别的脚本换过" : null;
    if (pre && !diag.coexistActive) {
      yieldedTo = pre;
      trace("turbopack.yield", pre);
      logger24.info(`${pre},本脚本不再挂接,以免改变对方的行为;依赖补丁的功能改用渲染兜底或停用`);
      setTimeout(() => {
        bypassPending();
        notifyInactive();
      }, 0);
      return;
    }
    let current5;
    let chainGet = null, chainSet = null;
    if (desc && ("get" in desc || "set" in desc)) {
      chainGet = desc.get;
      chainSet = desc.set;
      try {
        instrument(chainGet ? chainGet.call(W3) : void 0, { existing: true });
      } catch (e3) {
        logger24.warn(e3);
      }
    } else if (desc) {
      current5 = instrument(desc.value, { existing: true });
    }
    if (diag.noSet) {
      try {
        instrument(W3.TURBOPACK, { existing: true });
      } catch {
      }
      trace("turbopack.install", { existing: desc ? "get" in desc || "set" in desc ? "accessor" : "value" : "none", noSet: true });
      return;
    }
    if (desc && !desc.configurable) {
      logger24.warn("TURBOPACK 不可配置,只能包装其 push");
      try {
        instrument(W3.TURBOPACK, { existing: true });
      } catch {
      }
      return;
    }
    Object.defineProperty(W3, "TURBOPACK", {
      configurable: true,
      enumerable: desc ? desc.enumerable : true,
      get: ourGetter = function() {
        count("turbopack.get");
        if (chainGet) {
          const v3 = chainGet.call(this);
          return instrument(v3, { existing: true });
        }
        return current5;
      },
      set: function(v3) {
        trace("turbopack.set", Array.isArray(v3) ? "array" : typeof v3);
        v3 = instrument(v3);
        if (chainSet) chainSet.call(this, v3);
        else if (!chainGet) current5 = v3;
      }
    });
    logger24.debug("已安装打包器拦截");
    trace("turbopack.install", { existing: desc ? "get" in desc || "set" in desc ? "accessor" : "value" : "none" });
  }
  function findInRegistry(test2) {
    const out = [];
    const seen2 = /* @__PURE__ */ new Set();
    const consider2 = (id, f3) => {
      if (seen2.has(id) || typeof f3 !== "function") return;
      seen2.add(id);
      let src;
      try {
        const o3 = f3[META2]?.original ?? f3;
        src = isForeignWrapper(o3) ? String(o3.toString()) : fnToString.call(o3);
      } catch {
        return;
      }
      if (test2(src, id)) out.push([id, f3]);
    };
    const reg = runtime.registry;
    if (reg instanceof Map || reg instanceof W3.Map) for (const [id, f3] of reg) consider2(id, f3);
    else if (reg && typeof reg === "object") for (const id of Object.keys(reg)) consider2(isNaN(+id) ? id : +id, reg[id]);
    for (const [id, f3] of factories) consider2(id, f3);
    return out;
  }
  function buildReport() {
    const orphaned = [], pending3 = [];
    for (const p3 of patches) {
      if (p3.consumed || p3.all || p3.checkOnly) continue;
      const pend = findInRegistry((src) => {
        try {
          return matchesFind(src, p3.find);
        } catch {
          return false;
        }
      });
      const entry2 = `${p3.plugin}: ${describeFind(p3.rawFind)}`;
      if (pend.length) pending3.push(entry2);
      else if (!p3.noWarn) orphaned.push(entry2);
    }
    return { orphaned, pending: pending3 };
  }
  function patchReport() {
    const { orphaned, pending: pending3 } = buildReport();
    return {
      stats: { ...patchStats, patchedModules: [...patchStats.patchedModules], injectionFallbacks: [...patchStats.injectionFallbacks], takenOver: replacedByOther, yielded: !!yieldedTo },
      results: patchResults.slice(),
      orphaned,
      pending: pending3,
      // 已停用插件的补丁只校验不应用(开发构建):find 命中了但 match 失配的
      validateMisses: checkOnlyMismatches.slice(),
      ...false ? { timings: patchTimings() } : {}
    };
  }
  function logHealthReport() {
    const { orphaned } = buildReport();
    if (replacedByOther || yieldedTo) {
      logger24.info(`补丁统计:${yieldedTo ? "TURBOPACK 让给了先装的脚本" : "TURBOPACK 已被其他脚本接管"},${patchStats.bypassed} 条补丁记为 bypassed,依赖它的功能改用渲染兜底或停用`);
      return { siteChanged: false };
    }
    if (orphaned.length) logger24.warn(`以下补丁找不到对应模块(孤儿):
${orphaned.join("\n")}`);
    const noEffect = patchResults.some((r3) => r3.replacements.some((s3) => s3.status === "noEffect"));
    const siteChanged = patchStats.applied === 0 && (orphaned.length > 0 || noEffect);
    if (siteChanged) logger24.warn("本次没有任何补丁生效,站点构建很可能已变化");
    if (false) {
      logger24.warn("已禁用插件中失配的补丁:", checkOnlyMismatches);
    }
    if (false) {
      const slow = patchTimings().filter((t3) => t3.ms >= 5).slice(0, 5);
      if (slow.length) logger24.debug(`最慢的 find:${slow.map((t3) => `${t3.plugin} ${t3.ms}ms`).join(",")}`);
    }
    logger24.info(`补丁统计:applied ${patchStats.applied},bypassed ${patchStats.bypassed},noEffect ${patchStats.noEffect},errors ${patchStats.errors},运行时回退 ${patchStats.runtimeFallbacks},被补丁模块 ${patchStats.patchedModules.size}`);
    return { siteChanged };
  }
  var lostCheckTimer = 0;
  onModuleLoad(() => {
    if (lostCheckTimer) return;
    lostCheckTimer = setTimeout(() => {
      lostCheckTimer = 0;
      checkLostPatches();
    }, 300);
  });
  var replacedByOther = false;
  var takeoverListeners = /* @__PURE__ */ new Set();
  function onTakeover(cb) {
    if (replacedByOther || yieldedTo && inactiveNotified) {
      try {
        cb();
      } catch (e3) {
        logger24.error(e3);
      }
      return () => {
      };
    }
    takeoverListeners.add(cb);
    return () => takeoverListeners.delete(cb);
  }
  var TAKEOVER_GRACE_MS = 1e3;
  var suspect = null;
  var chainedValue = null;
  function takeoverReason() {
    const d3 = Object.getOwnPropertyDescriptor(W3, "TURBOPACK");
    if (!d3) return null;
    const v3 = "value" in d3 ? d3.value : (() => {
      try {
        return W3.TURBOPACK;
      } catch {
        return void 0;
      }
    })();
    if (v3 == null) return null;
    if (!instrumented.has(v3)) {
      if (v3 === chainedValue) return null;
      return d3.get && d3.get !== ourGetter ? "属性被重定义成别人的访问器,取到的值没经过本脚本" : "值被换掉,没经过本脚本";
    }
    const mine2 = pushWrapperOf.get(v3);
    if (!mine2) return null;
    const push = v3.push;
    if (push === mine2 || chainedPushOf.get(v3) === push) return null;
    return "push 被换掉";
  }
  function declareTakeover(why) {
    replacedByOther = true;
    trace("takeover", why);
    logger24.warn(`TURBOPACK 被其他脚本接管且没有串联本脚本的处理(${why}),不再争夺;之后加载的模块不打补丁,依赖补丁的功能改用渲染兜底或停用`);
    bypassPending();
    notifyInactive();
  }
  var inactiveNotified = false;
  function notifyInactive() {
    inactiveNotified = true;
    for (const cb of [...takeoverListeners]) {
      try {
        cb();
      } catch (e3) {
        logger24.error(e3);
      }
    }
    if (!runtime.registry) (yieldedTo ? logger24.info : logger24.warn).call(logger24, "没取到打包器的运行时,依赖站点模块的界面入口(渲染兜底等)无法启用;框架设置从脚本管理器菜单打开");
  }
  var takeoverSeq = 0;
  function bypassPending() {
    const results = [];
    for (const p3 of patches) {
      if (p3.consumed || p3.checkOnly || p3.all) continue;
      p3.consumed = true;
      const replacements = p3.replacement.map((r3) => ({ match: String(r3.match), status: "bypassed", reason: yieldedTo ? "TURBOPACK 让给先装的脚本" : "TURBOPACK 被接管" }));
      patchStats.bypassed += replacements.length;
      results.push({ plugin: p3.plugin, find: describeFind(p3.rawFind), moduleId: null, replacements });
    }
    patchResults.push(...results);
    if (!results.length) return;
    const id = `(${yieldedTo ? "TURBOPACK 让给先装的脚本" : "TURBOPACK 被接管"} #${++takeoverSeq})`;
    metaById.set(id, { id, patched: true, plugins: [...new Set(results.map((r3) => r3.plugin))], results, ranPatched: false });
    lostModules.add(id);
    for (const cb of [...lostListeners]) safeLost(cb, id);
  }
  function watchInstrumentation(durationMs = 2e4) {
    if (!installed2 || yieldedTo) return;
    const until = Date.now() + durationMs;
    const tick = () => {
      if (replacedByOther) return;
      try {
        const why = takeoverReason();
        if (!why) suspect = null;
        else if (!suspect) suspect = { why, since: Date.now(), calls: pushCalls };
        else if (pushCalls > suspect.calls) {
          if (why !== "push 被换掉") {
            try {
              chainedValue = W3.TURBOPACK;
            } catch {
            }
          }
          suspect = null;
        } else if (Date.now() - suspect.since >= TAKEOVER_GRACE_MS) {
          declareTakeover(why);
          return;
        }
      } catch {
      }
      if (Date.now() < until || suspect) setTimeout(tick, 50);
    };
    tick();
  }

  // .build-deps/UserscriptPP/core/lib/styles.js
  var logger25 = new Logger("Styles", "#f9a8d4");
  var styles = /* @__PURE__ */ new Map();
  var container = null;
  var pendingDom = false;
  var useSheets = /* @__PURE__ */ (() => {
    let v3 = null;
    return () => {
      if (v3 === null) {
        try {
          v3 = getSite().styleHost !== "element" && "adoptedStyleSheets" in Document.prototype && typeof CSSStyleSheet.prototype.replaceSync === "function";
        } catch {
          v3 = false;
        }
      }
      return v3;
    };
  })();
  var ourSheets = /* @__PURE__ */ new WeakSet();
  function syncSheet(name) {
    const s3 = styles.get(name);
    const doc = document;
    if (s3) {
      if (!s3.sheet) {
        s3.sheet = new CSSStyleSheet();
        ourSheets.add(s3.sheet);
      }
      if (s3.sheetCss !== s3.css) {
        try {
          s3.sheet.replaceSync(s3.css);
        } catch (e3) {
          logger25.warn(`样式 ${name} 解析失败`, e3);
        }
        s3.sheetCss = s3.css;
      }
    }
    const others = doc.adoptedStyleSheets.filter((x4) => !ourSheets.has(x4));
    const ours = [...styles.values()].filter((x4) => x4.enabled && x4.sheet).map((x4) => x4.sheet);
    doc.adoptedStyleSheets = [...others, ...ours];
  }
  function ensureContainer() {
    if (!document.head) {
      if (!pendingDom) {
        pendingDom = true;
        const go3 = () => {
          pendingDom = false;
          rebuild2();
        };
        if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go3, { once: true });
        else queueMicrotask(go3);
        const mo3 = new MutationObserver(() => {
          if (document.head) {
            mo3.disconnect();
            go3();
          }
        });
        mo3.observe(document.documentElement || document, { childList: true, subtree: true });
      }
      return null;
    }
    if (container && container.isConnected) return container;
    container = document.createElement("uspp-bloom-styles");
    container.style.display = "none";
    document.head.appendChild(container);
    return container;
  }
  function rebuild2() {
    const c3 = ensureContainer();
    if (!c3) return;
    for (const [name, s3] of styles) {
      if (!s3.enabled) {
        s3.el?.remove();
        continue;
      }
      if (!s3.el || s3.el.parentNode !== c3) {
        s3.el = document.createElement("style");
        s3.el.setAttribute("data-uspp-bloom", name);
        s3.el.textContent = s3.css;
        c3.appendChild(s3.el);
      }
    }
  }
  function sync3(name) {
    if (useSheets()) return syncSheet(name);
    const s3 = styles.get(name);
    if (!s3) return;
    const c3 = ensureContainer();
    if (!c3) return;
    if (!container.isConnected) return rebuild2();
    if (!s3.enabled) {
      s3.el?.remove();
      return;
    }
    if (!s3.el || s3.el.parentNode !== c3) {
      if (s3.el && s3.el.parentNode !== c3) return rebuild2();
      s3.el = document.createElement("style");
      s3.el.setAttribute("data-uspp-bloom", name);
      c3.appendChild(s3.el);
    }
    if (s3.el.textContent !== s3.css) s3.el.textContent = s3.css;
  }
  var shadows = /* @__PURE__ */ new Set();
  function syncShadows() {
    if (!shadows.size) return;
    const enabled = [...styles.entries()].filter(([, s3]) => s3.enabled);
    for (const sr of shadows) {
      if (!sr.host?.isConnected) continue;
      if (useSheets()) {
        for (const [name, s3] of enabled) if (!s3.sheet) {
          s3.sheet = new CSSStyleSheet();
          ourSheets.add(s3.sheet);
          try {
            s3.sheet.replaceSync(s3.css);
            s3.sheetCss = s3.css;
          } catch (e3) {
            logger25.warn(`样式 ${name} 解析失败`, e3);
          }
        }
        sr.adoptedStyleSheets = enabled.map(([, s3]) => s3.sheet).filter(Boolean);
      } else {
        let el = sr.querySelector("style[data-uspp-bloom-shadow]");
        if (!el) {
          el = document.createElement("style");
          el.setAttribute("data-uspp-bloom-shadow", "");
          sr.prepend(el);
        }
        const css9 = enabled.map(([, s3]) => s3.css).join("\n");
        if (el.textContent !== css9) el.textContent = css9;
      }
    }
  }
  function attachShadowStyles(sr) {
    shadows.add(sr);
    syncShadows();
    return () => shadows.delete(sr);
  }
  function registerStyle2(name, css9, enabled = true) {
    const s3 = styles.get(name);
    if (s3) {
      s3.css = css9;
      if (enabled) s3.enabled = true;
    } else styles.set(name, { css: css9, enabled, el: null });
    if (!useSheets() && container && !container.isConnected) {
      container = null;
      rebuild2();
    } else sync3(name);
    syncShadows();
  }
  function enableStyle(name) {
    const s3 = styles.get(name);
    if (!s3) {
      logger25.warn(`样式 ${name} 未注册`);
      return false;
    }
    if (s3.enabled) return false;
    s3.enabled = true;
    sync3(name);
    syncShadows();
    return true;
  }
  function disableStyle(name) {
    const s3 = styles.get(name);
    if (!s3 || !s3.enabled) return false;
    s3.enabled = false;
    s3.el?.remove();
    s3.el = null;
    if (useSheets()) syncSheet(name);
    syncShadows();
    return true;
  }
  function unregisterStyle(name) {
    const s3 = styles.get(name);
    if (!s3) return false;
    s3.el?.remove();
    styles.delete(name);
    if (useSheets()) syncSheet(null);
    syncShadows();
    return true;
  }

  // .build-deps/UserscriptPP/core/lib/finders.js
  var logger26 = new Logger("Finders", "#67e8f9");
  var fnToString2 = Function.prototype.toString;
  var REACT_MEMO = Symbol.for("react.memo");
  var REACT_FORWARD_REF = Symbol.for("react.forward_ref");
  function isSkippable(v3) {
    if (v3 == null) return true;
    const t3 = typeof v3;
    if (t3 !== "object" && t3 !== "function") return true;
    try {
      if (v3 === W3 || v3 === window || v3 === W3.document || v3 === document) return true;
      if (typeof W3.Node === "function" && v3 instanceof W3.Node) return true;
      if (v3 instanceof Map || v3 instanceof Set || v3 instanceof WeakMap || v3 instanceof WeakSet) return true;
      if (W3.Map && (v3 instanceof W3.Map || v3 instanceof W3.Set || v3 instanceof W3.WeakMap || v3 instanceof W3.WeakSet)) return true;
      if (v3 instanceof ArrayBuffer || ArrayBuffer.isView(v3)) return true;
      if (W3.ArrayBuffer && (v3 instanceof W3.ArrayBuffer || W3.ArrayBuffer.isView(v3))) return true;
      if (W3.WebSocket && v3 instanceof W3.WebSocket) return true;
      if (W3.MessagePort && v3 instanceof W3.MessagePort) return true;
      if (W3.EventTarget && v3 instanceof W3.EventTarget && !(t3 === "function")) return true;
      if (W3.Promise && v3 instanceof W3.Promise) return true;
      if (t3 === "function" || t3 === "object") {
        const probe = v3["$$uspp_probe_x"];
        if (probe != null) return true;
      }
    } catch {
      return true;
    }
    return false;
  }
  function quietly(fn2) {
    const c3 = W3.console || console;
    const ow = c3.warn, oe = c3.error;
    c3.warn = () => {
    };
    c3.error = () => {
    };
    try {
      return fn2();
    } finally {
      c3.warn = ow;
      c3.error = oe;
    }
  }
  function testSafe(filter2, v3) {
    try {
      return !!filter2(v3);
    } catch {
      return false;
    }
  }
  var SKIP_KEYS = /* @__PURE__ */ new Set(["default"]);
  function* candidates2(exports) {
    yield exports;
    if (isSkippable(exports)) return;
    let keys;
    try {
      keys = Object.keys(exports);
    } catch {
      return;
    }
    for (const k4 of keys) {
      if (k4.startsWith("__") || k4.startsWith("unstable_") || k4.startsWith("UNSAFE_")) continue;
      let v3;
      try {
        v3 = exports[k4];
      } catch {
        continue;
      }
      if (v3 == null || SKIP_KEYS.has(k4) && v3 === exports) continue;
      yield v3;
    }
  }
  function scan(filter2, { all = false, start = 0 } = {}) {
    const found = [];
    const seen2 = /* @__PURE__ */ new Set();
    let i3 = 0, hit = null;
    for (const exports of moduleCache.values()) {
      if (i3++ < start) continue;
      for (const v3 of candidates2(exports)) {
        if (v3 == null || typeof v3 !== "object" && typeof v3 !== "function") continue;
        if (seen2.has(v3)) continue;
        if (v3 !== exports && isSkippable(v3)) continue;
        if (testSafe(filter2, v3)) {
          if (!all) {
            hit = v3;
            return { hit, end: i3 };
          }
          seen2.add(v3);
          found.push(v3);
        }
      }
    }
    return { hit: all ? found : null, end: i3 };
  }
  function find(filter2, { all = false } = {}) {
    if (typeof filter2 !== "function") throw new TypeError("filter 必须是函数");
    return quietly(() => {
      syncRuntimeCache();
      return scan(filter2, { all }).hit;
    });
  }
  var findAll = (filter2) => find(filter2, { all: true });
  var codeCache = /* @__PURE__ */ new WeakMap();
  var codeOf = (f3) => {
    let c3 = codeCache.get(f3);
    if (c3 === void 0) {
      try {
        c3 = fnToString2.call(f3);
      } catch {
        c3 = "";
      }
      codeCache.set(f3, c3);
    }
    return c3;
  };
  var toPatterns = (ps) => ps.map(canonicalizeRegex);
  var isZustandStore = (v3) => typeof v3 === "function" && typeof v3.getState === "function" && typeof v3.subscribe === "function" && typeof v3.setState === "function";
  var storeKey = (name) => "use" + (name.startsWith("use") ? name.slice(3) : name).replace(/Store$/, "") + "Store";
  var filters = {
    byProps: (...keys) => (v3) => keys.every((k4) => v3[k4] != null),
    byCode: (...patterns) => {
      const ps = toPatterns(patterns);
      return (v3) => typeof v3 === "function" && ps.every((p3) => matchesOne(codeOf(v3), p3));
    },
    byDisplayName: (name) => (v3) => v3.displayName === name || v3.render?.displayName === name || v3.type?.displayName === name,
    // CSS 模块:导出对象的值是混淆后的类名字符串,每个类名都能在某个值里找到
    byClassName: (...classes3) => {
      const res = classes3.map((c3) => new RegExp(`(?:\\b|_)${escapeRegExp(c3)}(?:\\b|_)`));
      return (v3) => {
        if (!v3 || typeof v3 !== "object") return false;
        const vals = Object.values(v3);
        return vals.length > 0 && vals.every((x4) => typeof x4 === "string") && res.every((re) => vals.some((x4) => re.test(x4)));
      };
    },
    byStoreName: (name) => {
      const key = storeKey(name);
      return (v3) => isZustandStore(v3[key]);
    },
    componentByCode: (...patterns) => {
      const ps = toPatterns(patterns);
      const check4 = (f3) => typeof f3 === "function" && ps.every((p3) => matchesOne(codeOf(f3), p3));
      return (v3) => {
        if (check4(v3)) return true;
        if (v3.$$typeof === REACT_MEMO) return check4(v3.type) || check4(v3.type?.render);
        if (v3.$$typeof === REACT_FORWARD_REF) return check4(v3.render);
        return false;
      };
    }
  };
  var findByProps = (...keys) => find(filters.byProps(...keys));
  var findByCode = (...ps) => find(filters.byCode(...ps));
  var findByDisplayName = (name) => find(filters.byDisplayName(name));
  var findComponentByCode = (...ps) => find(filters.componentByCode(...ps));
  function findExportedComponent(...names) {
    const m3 = find(exportedComponentFilter(names));
    return m3 ? pickExported(names)(m3) : null;
  }
  function findStore(name) {
    const key = storeKey(name);
    const m3 = find((v3) => isZustandStore(v3[key]));
    return m3 ? m3[key] : null;
  }
  function mapMangledCssClasses(mod, classes3) {
    const out = {};
    if (!mod) return out;
    for (const name of classes3) {
      const re = new RegExp(`(?:\\b|_)${escapeRegExp(name)}(?:\\b|_)`);
      for (const k4 of Object.keys(mod)) {
        const v3 = mod[k4];
        if (typeof v3 === "string" && re.test(v3)) {
          out[name] = v3;
          break;
        }
      }
      if (!(name in out)) logger26.debug(`mapMangledCssClasses:模块里没有类名 ${name}`);
    }
    return out;
  }
  function findCssClasses(...classes3) {
    const mod = find(filters.byClassName(...classes3));
    return mod ? mapMangledCssClasses(mod, classes3) : {};
  }
  function findBulk(...filterFns) {
    const results = new Array(filterFns.length).fill(null);
    let left = filterFns.length;
    if (!left) return results;
    quietly(() => {
      syncRuntimeCache();
      outer: for (const exports of moduleCache.values()) {
        for (const v3 of candidates2(exports)) {
          if (v3 == null || typeof v3 !== "object" && typeof v3 !== "function") continue;
          if (v3 !== exports && isSkippable(v3)) continue;
          for (let i3 = 0; i3 < filterFns.length; i3++) {
            if (results[i3] === null && testSafe(filterFns[i3], v3)) {
              results[i3] = v3;
              if (--left === 0) break outer;
            }
          }
        }
      }
    });
    if (left) logger26.debug(`findBulk:${filterFns.length} 个过滤器只找到 ${filterFns.length - left} 个`);
    return results;
  }
  function incremental(filter2, pick2 = (v3) => v3) {
    let cursor = 0, reset = -1, last3 = -1;
    return () => {
      const v3 = getCacheVersion();
      if (v3 === last3) return null;
      last3 = v3;
      const r3 = getResetVersion();
      if (r3 !== reset) {
        reset = r3;
        cursor = 0;
      }
      return quietly(() => {
        syncRuntimeCache();
        const res = scan(filter2, { start: cursor });
        cursor = res.hit ? res.end - 1 : res.end;
        return res.hit ? pick2(res.hit) : null;
      });
    };
  }
  var lazyFind = (filter2, pick2) => proxyLazy(incremental(filter2, pick2));
  function lazyComponent(resolveFn, label) {
    let cached = null;
    const get = () => {
      if (cached) return cached;
      cached = resolveFn() ?? null;
      return cached;
    };
    const Lazy = (props) => {
      const C4 = get();
      if (!C4) return null;
      const React = getReact2();
      return React ? React.createElement(C4, props) : null;
    };
    Lazy.displayName = `UsppLazy(${label})`;
    Lazy.$$uspp_bloom_Resolve = get;
    return Lazy;
  }
  var exportedComponentFilter = (names) => (v3) => names.some((n2) => v3[n2] != null && (typeof v3[n2] === "function" || typeof v3[n2] === "object"));
  var pickExported = (names) => (m3) => {
    for (const n2 of names) if (m3[n2] != null) return m3[n2];
    return null;
  };
  var findLazy = (filter2) => lazyFind(filter2);
  var findByPropsLazy = (...keys) => lazyFind(filters.byProps(...keys));
  var findByCodeLazy = (...ps) => lazyFind(filters.byCode(...ps));
  var findByDisplayNameLazy = (name) => lazyComponent(incremental(filters.byDisplayName(name)), name);
  var findComponentByCodeLazy = (...ps) => lazyComponent(incremental(filters.componentByCode(...ps)), String(ps[0]));
  var findExportedComponentLazy = (...names) => lazyComponent(incremental(exportedComponentFilter(names), pickExported(names)), names[0]);
  var findStoreLazy = (name) => {
    const key = storeKey(name);
    return lazyFind((v3) => isZustandStore(v3[key]), (m3) => m3[key]);
  };
  var findCssClassesLazy = (...classes3) => lazyFind(filters.byClassName(...classes3), (m3) => {
    const r3 = mapMangledCssClasses(m3, classes3);
    return Object.keys(r3).length ? r3 : null;
  });
  var retryOnChange = () => {
    let last3 = -1;
    return () => {
      const v3 = getCacheVersion();
      if (v3 === last3) return false;
      last3 = v3;
      return true;
    };
  };
  var mapMangledModuleLazy = (patterns, mappers) => proxyLazy(() => {
    const r3 = mapMangledModule(patterns, mappers);
    return Object.keys(r3).length ? r3 : null;
  }, retryOnChange());
  function srcMatcher(patterns) {
    const ps = toPatterns(patterns);
    return (src) => ps.every((p3) => matchesOne(src, p3));
  }
  function findModuleFactory(...patterns) {
    const hit = findInRegistry(srcMatcher(patterns))[0];
    return hit ?? null;
  }
  function findModuleId(...patterns) {
    const hit = findModuleFactory(...patterns);
    return hit ? hit[0] : null;
  }
  function search(...patterns) {
    const out = {};
    for (const [id, f3] of findInRegistry(srcMatcher(patterns))) out[id] = f3;
    return out;
  }
  function requireModule(id) {
    if (moduleCache.has(id)) return moduleCache.get(id);
    if (moduleCache.has(+id)) return moduleCache.get(+id);
    try {
      const c3 = runtime.cache;
      if (c3 && c3[id] && !c3[id].error) return c3[id].exports;
      if (runtime.ctx && typeof runtime.ctx.r === "function") return runtime.ctx.r(isNaN(+id) ? id : +id);
      if (typeof runtime.require === "function" && runtime.registry && Object.prototype.hasOwnProperty.call(runtime.registry, id)) return runtime.require(isNaN(+id) ? id : +id);
    } catch (e3) {
      logger26.debug(`加载模块 ${id} 失败`, e3);
    }
    return null;
  }
  function mapMangledModule(patterns, mappers) {
    const out = {};
    const id = findModuleId(...Array.isArray(patterns) ? patterns : [patterns]);
    if (id == null) return out;
    const exports = requireModule(id);
    if (!exports) return out;
    quietly(() => {
      for (const k4 of Object.keys(exports)) {
        let v3;
        try {
          v3 = exports[k4];
        } catch {
          continue;
        }
        if (v3 == null) continue;
        for (const [name, filter2] of Object.entries(mappers)) {
          if (out[name] === void 0 && testSafe(filter2, v3)) out[name] = v3;
        }
      }
    });
    return out;
  }
  var IDENT2 = "[A-Za-z_$][\\w$]*";
  var DefaultChunkLoadRegex = new RegExp(`Promise\\.all\\(\\[([^\\]]*)\\]\\.map\\(\\(?${IDENT2}\\)?=>${IDENT2}\\.[lL]\\(${IDENT2}\\)\\)\\)\\.then\\(\\(\\)=>${IDENT2}\\((\\d+|"[^"]+")\\)\\)`);
  var WebpackChunkLoadRegex = new RegExp(`((?:Promise\\.all\\(\\[(?:${IDENT2}\\.e\\((?:\\d+|"[^"]+")\\),?)+\\]\\))|${IDENT2}\\.e\\((?:\\d+|"[^"]+")\\))\\.then\\(${IDENT2}\\.bind\\(${IDENT2},(\\d+|"[^"]+")\\)\\)`);
  var WEBPACK_CHUNK_ID = /\.e\((\d+|"[^"]+")\)/g;
  var isWebpack = () => typeof runtime.require === "function";
  var CHUNK_IN_LIST = /["'`]((?:\/?_next\/)?static\/chunks\/[^"'`]+?\.js)["'`]/g;
  var chunkPrefix = "/_next/";
  function setChunkPrefix(chunkPath) {
    if (typeof chunkPath === "string" && chunkPath) chunkPrefix = chunkPath.replace(/static\/chunks\/?$/, "") || "/";
  }
  var loadingChunks = /* @__PURE__ */ new Map();
  function loadChunk(path) {
    if (isWebpack()) {
      const e3 = runtime.require.e;
      if (typeof e3 !== "function") return Promise.reject(new Error("webpack 运行时没有分块加载函数(__webpack_require__.e)"));
      const key = String(path);
      if (!loadingChunks.has(key)) loadingChunks.set(key, Promise.resolve(e3(/^\d+$/.test(key) ? +key : key)).then(() => true, (err) => {
        loadingChunks.delete(key);
        throw err;
      }));
      return loadingChunks.get(key);
    }
    const p3 = String(path).replace(/^\/?_next\//, "");
    if (chunkPaths.has(p3) || [...chunkPaths].some((x4) => String(x4).endsWith(p3))) return Promise.resolve(true);
    if (loadingChunks.has(p3)) return loadingChunks.get(p3);
    const ctx = runtime.ctx;
    let promise;
    if (ctx && typeof ctx.l === "function") promise = Promise.resolve(ctx.l(p3)).then(() => true);
    else {
      promise = new Promise((resolve, reject) => {
        const el = document.createElement("script");
        el.src = new URL(chunkPrefix + p3, location.origin).href;
        el.async = true;
        el.onload = () => {
          el.remove();
          resolve(true);
        };
        el.onerror = () => {
          el.remove();
          reject(new Error(`加载分块失败:${p3}`));
        };
        (document.head || document.documentElement).appendChild(el);
      });
    }
    promise = promise.catch((e3) => {
      loadingChunks.delete(p3);
      throw e3;
    });
    loadingChunks.set(p3, promise);
    return promise;
  }
  var sleep3 = (ms) => new Promise((r3) => setTimeout(r3, ms));
  async function waitRegistered(id, ms = 5e3) {
    const inObject = () => {
      const r3 = runtime.registry;
      return !!r3 && !(r3 instanceof Map) && typeof r3.has !== "function" && Object.prototype.hasOwnProperty.call(r3, id);
    };
    const has = () => !!(inObject() || runtime.registry?.has?.(id) || runtime.registry?.has?.(String(id)) || moduleCache.has(id) || findInRegistry((_3, x4) => x4 == id).length);
    for (let t3 = 0; !has() && t3 < ms; t3 += 50) await sleep3(50);
    return has();
  }
  async function extractAndLoadChunks(code, matcher) {
    matcher ??= isWebpack() ? WebpackChunkLoadRegex : DefaultChunkLoadRegex;
    const patterns = Array.isArray(code) ? code : [code];
    const hit = findInRegistry(srcMatcher(patterns))[0];
    if (!hit) {
      logger26.warn("extractAndLoadChunks:没有找到匹配的模块", patterns.map(String));
      return false;
    }
    let src = "";
    try {
      src = String(hit[1].toString());
    } catch {
    }
    const re = matcher instanceof RegExp ? new RegExp(matcher.source, matcher.flags.replace("g", "")) : canonicalizeRegex(matcher);
    const m3 = re.exec(src);
    if (!m3) {
      logger26.warn("extractAndLoadChunks:模块里没有加载分块的写法", patterns.map(String));
      return false;
    }
    const paths = isWebpack() ? [...String(m3[1] || "").matchAll(WEBPACK_CHUNK_ID)].map((x4) => x4[1].replace(/^"|"$/g, "")) : [...String(m3[1] || "").matchAll(CHUNK_IN_LIST)].map((x4) => x4[1]);
    try {
      await Promise.all(paths.map(loadChunk));
    } catch (e3) {
      logger26.warn("extractAndLoadChunks:加载分块失败", e3);
      return false;
    }
    if (m3[2] == null) return true;
    const id = /^\d+$/.test(m3[2]) ? +m3[2] : m3[2].replace(/^"|"$/g, "");
    if (!await waitRegistered(id)) {
      logger26.warn(`extractAndLoadChunks:入口模块 ${id} 没有注册`);
      return false;
    }
    const exports = requireModule(id);
    if (exports == null) {
      logger26.warn(`extractAndLoadChunks:入口模块 ${id} 执行失败`);
      return false;
    }
    rescanRuntimeCache();
    return true;
  }
  function extractAndLoadChunksLazy(code, matcher) {
    let cache2 = null;
    return () => {
      if (cache2) return cache2;
      cache2 = extractAndLoadChunks(code, matcher).then((ok) => {
        if (!ok) cache2 = null;
        return ok;
      }, (e3) => {
        cache2 = null;
        throw e3;
      });
      return cache2;
    };
  }
  async function importModule(id) {
    const now2 = requireModule(id);
    if (now2 != null) return now2;
    const ctx = runtime.ctx;
    if (ctx && typeof ctx.A === "function") return ctx.A(id);
    if (await waitRegistered(id, 3e3)) return requireModule(id);
    throw new Error(`importModule:模块 ${id} 不可用`);
  }
  function waitFor(filter2, callback, timeoutMs) {
    const existing = find(filter2);
    if (existing) {
      try {
        callback(existing);
      } catch (e3) {
        logger26.error("waitFor 回调出错", e3);
      }
      return () => {
      };
    }
    let timer4;
    const unsub = onModuleLoad((exports) => {
      let hit = null;
      quietly(() => {
        for (const v3 of candidates2(exports)) {
          if (v3 == null || typeof v3 !== "object" && typeof v3 !== "function") continue;
          if (v3 !== exports && isSkippable(v3)) continue;
          if (testSafe(filter2, v3)) {
            hit = v3;
            break;
          }
        }
      });
      if (hit) {
        cancel();
        try {
          callback(hit);
        } catch (e3) {
          logger26.error("waitFor 回调出错", e3);
        }
      }
    });
    const cancel = () => {
      unsub();
      clearTimeout(timer4);
    };
    if (timeoutMs) timer4 = setTimeout(() => {
      unsub();
      logger26.warn(`waitFor 超时(${timeoutMs} ms)`, filter2);
    }, timeoutMs);
    return cancel;
  }
  function getAllStores() {
    const out = /* @__PURE__ */ new Map();
    quietly(() => {
      syncRuntimeCache();
      for (const exports of moduleCache.values()) {
        if (isSkippable(exports)) continue;
        let keys;
        try {
          keys = Object.keys(exports);
        } catch {
          continue;
        }
        for (const k4 of keys) {
          if (!k4.startsWith("use") || out.has(k4)) continue;
          let v3;
          try {
            v3 = exports[k4];
          } catch {
            continue;
          }
          if (isZustandStore(v3)) out.set(k4, v3);
        }
      }
    });
    return out;
  }
  var reactCache = null;
  function getReact2() {
    if (reactCache) return reactCache;
    reactCache = find((v3) => typeof v3.createElement === "function" && typeof v3.useState === "function" && typeof v3.Component === "function" && typeof v3.Fragment !== "undefined" && v3.version != null) || null;
    return reactCache;
  }

  // .build-deps/UserscriptPP/core/lib/dom.js
  var logger27 = new Logger("DOM", "#a7f3d0");
  var subs = /* @__PURE__ */ new Set();
  var mo = null;
  var pendingAdded = /* @__PURE__ */ new Set();
  var pendingRemoved = /* @__PURE__ */ new Set();
  var scheduled = false;
  var selfNodes = /* @__PURE__ */ new WeakSet();
  var selfWrites = /* @__PURE__ */ new WeakMap();
  var raf = (cb) => typeof requestAnimationFrame === "function" ? requestAnimationFrame(cb) : setTimeout(cb, 16);
  function isSelfRecord(r3) {
    if (r3.type === "childList") {
      const nodes = [...r3.addedNodes, ...r3.removedNodes];
      return nodes.length > 0 && nodes.every((n2) => selfNodes.has(n2));
    }
    const set = selfWrites.get(r3.target);
    if (!set) return false;
    if (r3.type === "attributes") return set.has(r3.attributeName);
    return set.has("#text");
  }
  function collect2(records2) {
    for (const r3 of records2) {
      if (isSelfRecord(r3)) continue;
      if (r3.type !== "childList") continue;
      for (const n2 of r3.addedNodes) if (n2.nodeType === 1) pendingAdded.add(n2);
      for (const n2 of r3.removedNodes) if (n2.nodeType === 1) pendingRemoved.add(n2);
    }
    if ((pendingAdded.size || pendingRemoved.size) && !scheduled) {
      scheduled = true;
      raf(flush2);
    }
  }
  function matchesIn(node, selector) {
    const out = [];
    try {
      if (node.matches?.(selector)) out.push(node);
      if (node.querySelectorAll) out.push(...node.querySelectorAll(selector));
    } catch {
    }
    return out;
  }
  function flush2() {
    scheduled = false;
    const added = [...pendingAdded].filter((n2) => n2.isConnected), removed = [...pendingRemoved].filter((n2) => !n2.isConnected);
    pendingAdded = /* @__PURE__ */ new Set();
    pendingRemoved = /* @__PURE__ */ new Set();
    for (const s3 of [...subs]) {
      if (s3.added) {
        const hits = /* @__PURE__ */ new Set();
        for (const n2 of added) for (const m3 of matchesIn(n2, s3.selector)) if (!s3.root || s3.root.contains(m3)) hits.add(m3);
        for (const el of hits) {
          try {
            s3.added(el);
          } catch (e3) {
            logger27.error("observe 回调出错", e3);
          }
        }
      }
      if (s3.removed) {
        const hits = /* @__PURE__ */ new Set();
        for (const n2 of removed) for (const m3 of matchesIn(n2, s3.selector)) hits.add(m3);
        for (const el of hits) {
          try {
            s3.removed(el);
          } catch (e3) {
            logger27.error("observe 回调出错", e3);
          }
        }
      }
    }
  }
  function ensureObserver() {
    if (mo) return;
    const target2 = document.documentElement || document;
    mo = new MutationObserver(collect2);
    mo.observe(target2, { childList: true, subtree: true });
  }
  function observe2(selector, { added, removed, root: root4 } = {}) {
    const s3 = { selector, added, removed, root: root4 };
    subs.add(s3);
    ensureObserver();
    if (added) raf(() => {
      if (!subs.has(s3)) return;
      for (const el of matchesIn(root4 || document, selector)) {
        try {
          added(el);
        } catch (e3) {
          logger27.error("observe 回调出错", e3);
        }
      }
    });
    return () => subs.delete(s3);
  }
  function waitForElement(selector, { root: root4, timeout = 0 } = {}) {
    const now2 = (root4 || document).querySelector?.(selector);
    if (now2) return Promise.resolve(now2);
    return new Promise((resolve) => {
      let timer4 = 0;
      const off = observe2(selector, { root: root4, added: (el) => {
        off();
        clearTimeout(timer4);
        resolve(el);
      } });
      if (timeout > 0) timer4 = setTimeout(() => {
        off();
        resolve(null);
      }, timeout);
    });
  }
  function markWrite(el, key) {
    let set = selfWrites.get(el);
    if (!set) selfWrites.set(el, set = /* @__PURE__ */ new Set());
    set.add(key);
    if (mo) collect2(mo.takeRecords());
  }
  function setAttr(el, name, value) {
    if (!el) return false;
    if (value == null || value === false) {
      if (!el.hasAttribute(name)) return false;
      el.removeAttribute(name);
    } else {
      const v3 = value === true ? "" : String(value);
      if (el.getAttribute(name) === v3) return false;
      el.setAttribute(name, v3);
    }
    markWrite(el, name);
    return true;
  }
  function setText(el, text) {
    if (!el) return false;
    const v3 = String(text ?? "");
    if (el.textContent === v3) return false;
    el.textContent = v3;
    markWrite(el, "#text");
    for (const n2 of el.childNodes) selfNodes.add(n2);
    return true;
  }
  function toggleClass(el, name, force) {
    if (!el) return false;
    const has = el.classList.contains(name);
    const want = force === void 0 ? !has : !!force;
    if (has === want) return false;
    el.classList.toggle(name, want);
    markWrite(el, "class");
    return true;
  }
  function setStyle(el, prop, value) {
    if (!el) return false;
    const v3 = value == null ? "" : String(value);
    if (el.style.getPropertyValue(prop) === v3) return false;
    if (v3) el.style.setProperty(prop, v3);
    else el.style.removeProperty(prop);
    markWrite(el, "style");
    return true;
  }
  function mount2(parent, node, before = null) {
    if (!parent || !node) return node;
    selfNodes.add(node);
    if (node.parentNode === parent && (before == null ? node === parent.lastChild || node.nextSibling == null : node.nextSibling === before)) return node;
    parent.insertBefore(node, before);
    if (mo) collect2(mo.takeRecords());
    return node;
  }
  function unmount(node) {
    if (!node?.parentNode) return;
    selfNodes.add(node);
    node.remove();
    if (mo) collect2(mo.takeRecords());
  }

  // .build-deps/UserscriptPP/core/lib/route.js
  var installed3 = false;
  var last2 = null;
  var parser = null;
  function setRouteParser(fn2) {
    parser = typeof fn2 === "function" ? fn2 : null;
  }
  function check3() {
    const url = location.href;
    if (url === last2) return;
    const prev = last2;
    last2 = url;
    let info;
    if (parser) {
      try {
        info = parser(new URL(url));
      } catch {
        info = void 0;
      }
    }
    dispatch(Events.ROUTE_CHANGE, { url, previous: prev, info });
  }
  function installRouteWatcher() {
    if (installed3) return;
    installed3 = true;
    last2 = location.href;
    const H3 = W3.history;
    for (const name of ["pushState", "replaceState"]) {
      const orig = H3[name];
      if (typeof orig !== "function") continue;
      const wrapped2 = function(...args) {
        const r3 = orig.apply(this, args);
        try {
          check3();
        } catch {
        }
        return r3;
      };
      try {
        H3[name] = wrapped2;
      } catch {
      }
    }
    W3.addEventListener("popstate", check3);
    W3.addEventListener("hashchange", check3);
  }
  function onRouteChange4(fn2) {
    installRouteWatcher();
    return subscribe(Events.ROUTE_CHANGE, fn2);
  }

  // .build-deps/UserscriptPP/core/lib/network.js
  var logger28 = new Logger("Network", "#c4b5fd");
  var reqSubs = /* @__PURE__ */ new Set();
  var resSubs = /* @__PURE__ */ new Set();
  var reqRw = /* @__PURE__ */ new Set();
  var resRw = /* @__PURE__ */ new Set();
  var wsSubs = /* @__PURE__ */ new Set();
  var esSubs = /* @__PURE__ */ new Set();
  var installed4 = false;
  var wsInstalled = false;
  var esInstalled = false;
  var test = (matcher, url, method) => {
    try {
      if (!matcher) return true;
      if (typeof matcher === "string") return url.includes(matcher);
      if (matcher instanceof RegExp) {
        matcher.lastIndex = 0;
        return matcher.test(url);
      }
      if (typeof matcher === "function") return !!matcher(url, method);
    } catch {
    }
    return false;
  };
  var call = (fn2, ctx) => {
    try {
      const r3 = fn2(ctx);
      r3?.catch?.((e3) => logger28.error("网络回调出错", e3));
    } catch (e3) {
      logger28.error("网络回调出错", e3);
    }
  };
  var isResponse = (r3) => !!r3 && typeof r3 === "object" && typeof r3.clone === "function" && typeof r3.text === "function" && "status" in r3;
  var absUrl = (u3) => {
    try {
      return new URL(u3, location.href).href;
    } catch {
      return String(u3);
    }
  };
  function makeResponse(body, init = {}) {
    const R3 = W3.Response || Response;
    if (body != null && typeof body === "object" && !(body instanceof ArrayBuffer) && !ArrayBuffer.isView(body) && !(typeof Blob !== "undefined" && body instanceof Blob) && typeof body.getReader !== "function") {
      const headers = new (W3.Headers || Headers)(init.headers || {});
      if (!headers.has("content-type")) headers.set("content-type", "application/json");
      return new R3(JSON.stringify(body), { status: 200, ...init, headers });
    }
    return new R3(body, { status: 200, ...init });
  }
  async function readChunks(res, onChunk) {
    const reader = res.body?.getReader?.();
    if (!reader) {
      onChunk(await res.text(), true);
      return;
    }
    const dec = new TextDecoder();
    for (; ; ) {
      const { value, done } = await reader.read();
      if (done) {
        onChunk("", true);
        break;
      }
      onChunk(dec.decode(value, { stream: true }), false);
    }
  }
  var resCtx = (res, url, method) => ({
    url,
    method,
    status: res.status,
    headers: res.headers,
    type: "fetch",
    clone: () => res.clone(),
    text: () => res.clone().text(),
    json: () => res.clone().json(),
    onChunk: (cb) => readChunks(res.clone(), cb)
  });
  var bodyText = (b3) => typeof b3 === "string" ? b3 : null;
  function wrapFetch() {
    const orig = W3.fetch;
    if (typeof orig !== "function") return;
    const fireRead = (res, url, method) => {
      for (const s3 of resSubs) if (test(s3.matcher, url, method)) call(s3.handler, resCtx(res, url, method));
    };
    const wrapped2 = function(input, init) {
      let url = "", method = "GET";
      try {
        url = typeof input === "string" ? input : input?.url ?? String(input);
        method = (init?.method || input?.method || "GET").toUpperCase();
      } catch {
      }
      for (const s3 of reqSubs) if (test(s3.matcher, url, method)) call(s3.handler, { url, method, init, input, type: "fetch" });
      const rq = [...reqRw].filter((s3) => test(s3.matcher, url, method));
      const rs = [...resRw].filter((s3) => test(s3.matcher, url, method));
      const self = this;
      if (!rq.length && !rs.length) {
        const p3 = orig.apply(self, arguments);
        if (resSubs.size) p3.then((res) => fireRead(res, url, method), () => {
        });
        return p3;
      }
      return (async () => {
        let curInput = input, curInit = init, curUrl = url, early = null;
        for (const s3 of rq) {
          const ctx = {
            url: curUrl,
            method,
            init: curInit,
            input: curInput,
            type: "fetch",
            body: bodyText(curInit?.body),
            json: () => JSON.parse(bodyText(curInit?.body) ?? "null"),
            respond: makeResponse
          };
          let r3;
          try {
            r3 = await s3.handler(ctx);
          } catch (e3) {
            logger28.error("请求改写出错,跳过", e3);
            continue;
          }
          if (!r3) continue;
          if (isResponse(r3)) {
            early = r3;
            break;
          }
          if (r3.block) throw new TypeError("Failed to fetch");
          if (r3.url != null && String(r3.url) !== curUrl) {
            curUrl = String(r3.url);
            curInput = typeof curInput === "string" || curInput instanceof URL || !curInput?.url ? curUrl : new (W3.Request || Request)(curUrl, curInput);
          }
          if (r3.body !== void 0) curInit = { ...curInit || {}, body: typeof r3.body === "string" ? r3.body : JSON.stringify(r3.body) };
          if (r3.init) curInit = { ...curInit || {}, ...r3.init };
        }
        let res = early ?? await orig.call(self, curInput, curInit);
        for (const s3 of rs) {
          let r3;
          try {
            r3 = await s3.handler({ ...resCtx(res, curUrl, method), respond: makeResponse });
          } catch (e3) {
            logger28.error("响应改写出错,跳过", e3);
            continue;
          }
          if (isResponse(r3)) res = r3;
        }
        if (resSubs.size) fireRead(res, curUrl, method);
        return res;
      })();
    };
    try {
      W3.fetch = wrapped2;
    } catch (e3) {
      logger28.warn("无法包装 fetch", e3);
    }
  }
  function wrapXhr() {
    const X3 = W3.XMLHttpRequest;
    if (!X3?.prototype) return;
    const open3 = X3.prototype.open, send3 = X3.prototype.send;
    X3.prototype.open = function(method, url, ...rest) {
      const info = { method: String(method || "GET").toUpperCase(), url: String(url), blocked: false };
      for (const s3 of reqRw) {
        if (!test(s3.matcher, info.url, info.method)) continue;
        let r3;
        try {
          r3 = s3.handler({ url: info.url, method: info.method, type: "xhr", phase: "open", respond: makeResponse });
        } catch (e3) {
          logger28.error("请求改写出错,跳过", e3);
          continue;
        }
        if (r3?.then) {
          logger28.warn("XHR 请求的改写函数必须同步返回,已忽略");
          continue;
        }
        if (r3?.block) info.blocked = true;
        else if (r3?.url != null) info.url = String(r3.url);
      }
      this.__uspp_bloom_Req = info;
      return open3.call(this, method, info.url, ...rest);
    };
    X3.prototype.send = function(body) {
      const info = this.__uspp_bloom_Req;
      if (info) {
        if (info.blocked) {
          const xhr = this;
          setTimeout(() => {
            try {
              xhr.abort();
            } catch {
            }
            try {
              xhr.dispatchEvent(new (W3.ProgressEvent || Event)("error"));
              xhr.dispatchEvent(new (W3.ProgressEvent || Event)("loadend"));
            } catch {
            }
          }, 0);
          return void 0;
        }
        for (const s3 of reqRw) {
          if (!test(s3.matcher, info.url, info.method) || typeof body !== "string") continue;
          let r3;
          try {
            r3 = s3.handler({ url: info.url, method: info.method, type: "xhr", phase: "send", body, json: () => JSON.parse(body), respond: makeResponse });
          } catch (e3) {
            logger28.error("请求改写出错,跳过", e3);
            continue;
          }
          if (r3?.then) continue;
          if (r3?.body !== void 0) body = typeof r3.body === "string" ? r3.body : JSON.stringify(r3.body);
        }
        for (const s3 of reqSubs) if (test(s3.matcher, info.url, info.method)) call(s3.handler, { ...info, body, type: "xhr" });
        const rs = [...resRw].filter((s3) => test(s3.matcher, info.url, info.method));
        if (rs.length) installXhrRewrite(this, info, rs);
        if (resSubs.size) this.addEventListener("load", () => {
          for (const s3 of resSubs) if (test(s3.matcher, info.url, info.method)) {
            const rt = this.responseType;
            const text = () => Promise.resolve(rt === "" || rt === "text" ? this.responseText : rt === "json" ? JSON.stringify(this.response) : "");
            const json = () => rt === "json" ? Promise.resolve(this.response) : text().then(JSON.parse);
            call(s3.handler, { ...info, status: this.status, type: "xhr", text, json, clone: () => null, onChunk: (cb) => text().then((t3) => cb(t3, true)) });
          }
        });
      }
      return send3.call(this, body);
    };
  }
  function installXhrRewrite(xhr, info, subs2) {
    const proto = Object.getPrototypeOf(xhr);
    const getText = Object.getOwnPropertyDescriptor(W3.XMLHttpRequest.prototype, "responseText")?.get;
    const getResp = Object.getOwnPropertyDescriptor(W3.XMLHttpRequest.prototype, "response")?.get;
    if (!getText || !getResp) return;
    let computed = null;
    const compute = () => {
      if (computed) return computed;
      if (xhr.readyState !== 4) return null;
      const rt = xhr.responseType;
      if (rt !== "" && rt !== "text" && rt !== "json") return null;
      let text = rt === "json" ? JSON.stringify(getResp.call(xhr)) : getText.call(xhr);
      for (const s3 of subs2) {
        let r3;
        try {
          r3 = s3.handler({ ...info, status: xhr.status, type: "xhr", text: () => text, json: () => JSON.parse(text) });
        } catch (e3) {
          logger28.error("响应改写出错,跳过", e3);
          continue;
        }
        if (r3?.then) {
          logger28.warn("XHR 响应的改写函数必须同步返回,已忽略");
          continue;
        }
        if (r3 === void 0 || r3 === null) continue;
        text = typeof r3 === "string" ? r3 : JSON.stringify(r3);
      }
      return computed = { text, rt };
    };
    try {
      Object.defineProperty(xhr, "responseText", { configurable: true, get() {
        const c3 = compute();
        return c3 && c3.rt !== "json" ? c3.text : getText.call(this);
      } });
      Object.defineProperty(xhr, "response", { configurable: true, get() {
        const c3 = compute();
        if (!c3) return getResp.call(this);
        try {
          return c3.rt === "json" ? JSON.parse(c3.text) : c3.text;
        } catch {
          return null;
        }
      } });
    } catch (e3) {
      logger28.debug("无法改写 XHR 响应", e3, proto);
    }
  }
  function installNetworkHooks() {
    if (installed4) return;
    installed4 = true;
    wrapFetch();
    wrapXhr();
  }
  var addSub = (set, matcher, handler) => {
    installNetworkHooks();
    const s3 = { matcher, handler };
    set.add(s3);
    return () => set.delete(s3);
  };
  var onRequest = (matcher, handler) => addSub(reqSubs, matcher, handler);
  var onResponse = (matcher, handler) => addSub(resSubs, matcher, handler);
  var rewriteRequest = (matcher, handler) => addSub(reqRw, matcher, handler);
  var rewriteResponse = (matcher, handler) => addSub(resRw, matcher, handler);
  var liveSubs = (set, url, kind, hook2) => {
    const out = [];
    for (const s3 of set) if (s3.hooks[hook2] && test(s3.matcher, url, kind)) out.push(s3);
    return out;
  };
  function hookMessages(target2, url, subsSet, kind) {
    target2.addEventListener("message", (e3) => {
      let data = e3.data, changed = false;
      for (const s3 of liveSubs(subsSet, url, kind, "message")) {
        if (!s3.hooks.message) continue;
        let r3;
        try {
          r3 = s3.hooks.message(data, target2);
        } catch (err) {
          logger28.error(`${kind} 消息处理出错`, err);
          continue;
        }
        if (r3 === false) {
          e3.stopImmediatePropagation();
          return;
        }
        if (r3 !== void 0) {
          data = r3;
          changed = true;
        }
      }
      if (changed) {
        try {
          Object.defineProperty(e3, "data", { value: data, configurable: true });
        } catch {
        }
      }
    });
  }
  function wrapConstructor(name, subsSet, onCreate) {
    const Orig = W3[name];
    if (typeof Orig !== "function") return false;
    const P4 = new Proxy(Orig, {
      construct(target2, args, newTarget) {
        const obj = Reflect.construct(target2, args, newTarget === P4 ? target2 : newTarget);
        try {
          onCreate(obj, absUrl(args[0]));
        } catch (e3) {
          logger28.error(`${name} 包装出错`, e3);
        }
        return obj;
      }
    });
    try {
      W3[name] = P4;
      return true;
    } catch (e3) {
      logger28.warn(`无法包装 ${name}`, e3);
      return false;
    }
  }
  function onWebSocket(matcher, hooks2 = {}) {
    if (!wsInstalled) {
      wsInstalled = true;
      wrapConstructor("WebSocket", wsSubs, (ws, url) => {
        hookMessages(ws, url, wsSubs, "WebSocket");
        const send3 = ws.send;
        Object.defineProperty(ws, "send", {
          configurable: true,
          writable: true,
          value: function(data) {
            for (const s4 of liveSubs(wsSubs, url, "WebSocket", "send")) {
              let r3;
              try {
                r3 = s4.hooks.send(data, ws);
              } catch (e3) {
                logger28.error("WebSocket 发送处理出错", e3);
                continue;
              }
              if (r3 === false) return void 0;
              if (r3 !== void 0) data = r3;
            }
            return send3.call(this, data);
          }
        });
        for (const s4 of liveSubs(wsSubs, url, "WebSocket", "open")) {
          try {
            s4.hooks.open(ws, url);
          } catch (e3) {
            logger28.error("WebSocket open 处理出错", e3);
          }
        }
      });
    }
    const s3 = { matcher, hooks: hooks2 };
    wsSubs.add(s3);
    return () => wsSubs.delete(s3);
  }
  function onEventSource(matcher, hooks2 = {}) {
    if (!esInstalled) {
      esInstalled = true;
      wrapConstructor("EventSource", esSubs, (es, url) => {
        hookMessages(es, url, esSubs, "EventSource");
        for (const s4 of liveSubs(esSubs, url, "EventSource", "open")) {
          try {
            s4.hooks.open(es, url);
          } catch (e3) {
            logger28.error("EventSource open 处理出错", e3);
          }
        }
      });
    }
    const s3 = { matcher, hooks: hooks2 };
    esSubs.add(s3);
    return () => esSubs.delete(s3);
  }

  // .build-deps/UserscriptPP/core/lib/jsxhook.js
  var logger29 = new Logger("RenderHook", "#fca5a5");
  var hooks = /* @__PURE__ */ new Map();
  var stringHooks = /* @__PURE__ */ new Map();
  var installed5 = false;
  var target = null;
  function isWritableJsx(exp) {
    try {
      if (!exp || typeof exp !== "object") return false;
      const d3 = Object.getOwnPropertyDescriptor(exp, "jsx");
      const d22 = Object.getOwnPropertyDescriptor(exp, "jsxs");
      return !!(d3 && d22 && "value" in d3 && d3.writable && typeof d3.value === "function" && typeof d22.value === "function" && exp.Fragment);
    } catch {
      return false;
    }
  }
  function locate() {
    const c3 = runtime.cache;
    if (c3) for (const id of Object.keys(c3)) {
      const exp = c3[id]?.exports;
      if (isWritableJsx(exp)) return exp;
    }
    for (const exp of moduleCache.values()) if (isWritableJsx(exp)) return exp;
    return null;
  }
  var busy2 = false;
  function wrap(orig) {
    const wrapped2 = function(type, props, key) {
      const set = typeof type === "string" ? stringHooks.get(type) : hooks.get(type);
      if (!set || busy2 || !props) return orig.apply(this, arguments);
      busy2 = true;
      try {
        for (const fn2 of set) {
          try {
            const out = fn2(props, key, (p3 = props) => orig.call(this, type, p3, key));
            if (out !== void 0) return out;
          } catch (e3) {
            logger29.error("渲染兜底钩子出错", e3);
          }
        }
      } finally {
        busy2 = false;
      }
      return orig.apply(this, arguments);
    };
    wrapped2.$$uspp_bloom_Original = orig;
    return wrapped2;
  }
  function install2() {
    if (installed5) return true;
    target = locate();
    if (!target) return false;
    try {
      target.jsx = wrap(target.jsx);
      target.jsxs = wrap(target.jsxs);
      installed5 = true;
      logger29.debug("已挂接 jsx 运行时");
      return true;
    } catch (e3) {
      logger29.warn("挂接 jsx 运行时失败", e3);
      return false;
    }
  }
  var waiting = false;
  function ensureInstalled() {
    if (install2() || waiting) return;
    waiting = true;
    const off = onModuleLoad(() => {
      if (install2()) {
        off();
        waiting = false;
      }
    });
  }
  function addRenderHook(type, fn2) {
    if (!type) return () => {
    };
    const map = typeof type === "string" ? stringHooks : hooks;
    let set = map.get(type);
    if (!set) map.set(type, set = /* @__PURE__ */ new Set());
    set.add(fn2);
    ensureInstalled();
    return () => set.delete(fn2);
  }
  var asArray = (c3) => c3 == null ? [] : Array.isArray(c3) ? c3 : [c3];
  function treeHas(node, test2, depth = 6) {
    if (node == null || depth < 0) return false;
    if (Array.isArray(node)) return node.some((n2) => treeHas(n2, test2, depth));
    if (typeof node !== "object") return false;
    if (test2(node)) return true;
    return treeHas(node.props?.children, test2, depth - 1);
  }

  // .build-deps/UserscriptPP/core/lib/slots.js
  var logger30 = new Logger("Slots", "#fdba74");
  var slots = /* @__PURE__ */ new Map();
  var listeners4 = /* @__PURE__ */ new Map();
  var anyListeners = /* @__PURE__ */ new Set();
  var version = 0;
  function emit(slot) {
    version++;
    for (const fn2 of [...listeners4.get(slot) || [], ...anyListeners]) {
      try {
        fn2(slot);
      } catch (e3) {
        logger30.error("注入点监听者出错", e3);
      }
    }
  }
  function addSlotItem(slot, id, def) {
    if (!slot || id == null) throw new Error("addSlotItem 需要注入点名和 ID");
    let m3 = slots.get(slot);
    if (!m3) slots.set(slot, m3 = /* @__PURE__ */ new Map());
    m3.set(String(id), { ...def, id: String(id) });
    emit(slot);
  }
  function removeSlotItem(slot, id) {
    if (slots.get(slot)?.delete(String(id))) emit(slot);
  }
  function getSlotItems(slot, { all = false } = {}) {
    const list2 = [...slots.get(slot)?.values() ?? []].sort((a3, b3) => (a3.order ?? 0) - (b3.order ?? 0));
    return all ? list2 : list2.filter((d3) => !isPatchOnly(d3));
  }
  function onSlotChange(slot, fn2) {
    const set = slot === "*" ? anyListeners : listeners4.get(slot) || (listeners4.set(slot, /* @__PURE__ */ new Set()), listeners4.get(slot));
    set.add(fn2);
    return () => set.delete(fn2);
  }
  var getSlotVersion = () => version;
  var slotValue = (v3, ctx) => typeof v3 === "function" ? !!v3(ctx) : !!v3;
  function applyMenuPatches(slot, items2, ctx) {
    let cur = Array.isArray(items2) ? items2.slice() : [];
    for (const def of getSlotItems(slot, { all: true })) {
      if (typeof def.patch !== "function") continue;
      try {
        const r3 = def.patch(cur, ctx);
        if (Array.isArray(r3)) cur = r3;
      } catch (e3) {
        logger30.error(`菜单补丁 ${def.id} 出错,已跳过`, e3);
      }
    }
    return cur;
  }
  var isPatchOnly = (def) => typeof def.patch === "function" && def.label == null && def.render == null;

  // .build-deps/UserscriptPP/core/lib/patcher.js
  var logger31 = new Logger("Patcher", "#f9a8d4");
  var records = /* @__PURE__ */ new WeakMap();
  var safe = (label, fn2) => {
    try {
      return fn2();
    } catch (e3) {
      logger31.error(`${label} 出错`, e3);
      return void 0;
    }
  };
  function install3(obj, name) {
    const orig = obj[name];
    if (typeof orig !== "function") throw new TypeError(`patchMethod:${String(name)} 不是函数`);
    const own = Object.prototype.hasOwnProperty.call(obj, name);
    const desc = own ? Object.getOwnPropertyDescriptor(obj, name) : null;
    const rec = { orig, own, desc, hooks: [], wrapper: null, installed: true };
    const wrapper = function(...args) {
      const self = this;
      const call2 = (a3) => new.target ? Reflect.construct(rec.orig, a3, new.target) : rec.orig.apply(self, a3);
      if (!rec.hooks.length) return call2(args);
      let skip = false;
      for (const hk of rec.hooks) {
        if (!hk.before) continue;
        const r3 = safe(`before 补丁(${hk.label})`, () => hk.before(args, self));
        if (r3 === false) skip = true;
      }
      let result;
      if (!skip) {
        let next = call2;
        for (const hk of rec.hooks) {
          if (!hk.instead) continue;
          const inner = next;
          next = (a3) => {
            let innerThrew = false;
            const callInner = (x4) => {
              try {
                return inner(x4);
              } catch (e3) {
                innerThrew = true;
                throw e3;
              }
            };
            try {
              return hk.instead(a3, (...x4) => callInner(x4.length ? x4 : a3), self);
            } catch (e3) {
              if (innerThrew) throw e3;
              logger31.error(`instead 补丁(${hk.label})出错,改用原方法`, e3);
              return inner(a3);
            }
          };
        }
        result = next(args);
      }
      for (const hk of rec.hooks) {
        if (!hk.after) continue;
        const r3 = safe(`after 补丁(${hk.label})`, () => hk.after(args, result, self));
        if (r3 !== void 0) result = r3;
      }
      return result;
    };
    try {
      Object.defineProperty(wrapper, "name", { value: orig.name, configurable: true });
      Object.defineProperty(wrapper, "length", { value: orig.length, configurable: true });
      Object.defineProperty(wrapper, "toString", { value: function toString() {
        return Function.prototype.toString.call(rec.orig);
      }, configurable: true, writable: true });
      if (orig.prototype) wrapper.prototype = orig.prototype;
    } catch {
    }
    rec.wrapper = wrapper;
    if (desc && !desc.writable && !desc.set && !desc.configurable) throw new TypeError(`patchMethod:${String(name)} 只读,无法补丁`);
    if (desc && "value" in desc) Object.defineProperty(obj, name, { ...desc, value: wrapper });
    else obj[name] = wrapper;
    return rec;
  }
  function patchMethod(obj, name, hooks2 = {}, label = "") {
    if (!obj || typeof obj !== "object" && typeof obj !== "function") throw new TypeError("patchMethod 需要对象");
    let map = records.get(obj);
    if (!map) records.set(obj, map = /* @__PURE__ */ new Map());
    let rec = map.get(name);
    if (!rec || !rec.installed) {
      rec = install3(obj, name);
      map.set(name, rec);
    }
    const hk = { before: hooks2.before, instead: hooks2.instead, after: hooks2.after, label: label || hooks2.label || String(name) };
    rec.hooks.push(hk);
    let done = false;
    return () => {
      if (done) return;
      done = true;
      const i3 = rec.hooks.indexOf(hk);
      if (i3 >= 0) rec.hooks.splice(i3, 1);
      if (rec.hooks.length || !rec.installed) return;
      let currentValue;
      try {
        currentValue = obj[name];
      } catch {
        return;
      }
      if (currentValue !== rec.wrapper) return;
      try {
        if (rec.own) Object.defineProperty(obj, name, { ...rec.desc, value: rec.orig });
        else delete obj[name];
        rec.installed = false;
        map.delete(name);
      } catch (e3) {
        logger31.debug("还原方法失败,保留透传", e3);
      }
    };
  }
  var isPatched = (obj, name) => !!records.get(obj)?.get(name)?.hooks.length;

  // .build-deps/UserscriptPP/core/lib/datastore.js
  var logger32 = new Logger("DataStore", "#99f6e4");
  var DATA_DB = `UserscriptPP:${SCRIPT_ID}:data`;
  var STORE = "kv";
  var SEP = "\0";
  var GM_PREFIX = "data:";
  var dbp = null;
  var memory = null;
  function db() {
    if (dbp) return dbp;
    dbp = new Promise((resolve, reject) => {
      const idb = W3.indexedDB || (typeof indexedDB !== "undefined" ? indexedDB : null);
      if (!idb) return reject(new Error("no indexedDB"));
      const req = idb.open(DATA_DB, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(STORE)) req.result.createObjectStore(STORE);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
      req.onblocked = () => reject(new Error("blocked"));
    }).catch((e3) => {
      logger32.warn("IndexedDB 不可用,插件数据只保存在本次页面的内存里", e3?.message ?? e3);
      memory ??= /* @__PURE__ */ new Map();
      return null;
    });
    return dbp;
  }
  var tx = async (mode, fn2) => {
    const d3 = await db();
    return new Promise((resolve, reject) => {
      const t3 = d3.transaction(STORE, mode);
      fn2(t3.objectStore(STORE));
      t3.oncomplete = () => resolve();
      t3.onerror = () => reject(t3.error);
      t3.onabort = () => reject(t3.error);
    });
  };
  var reqValue = (r3) => new Promise((resolve, reject) => {
    r3.onsuccess = () => resolve(r3.result);
    r3.onerror = () => reject(r3.error);
  });
  async function idbGet2(k4) {
    const d3 = await db();
    if (!d3) return memory.get(k4);
    return reqValue(d3.transaction(STORE, "readonly").objectStore(STORE).get(k4));
  }
  async function idbSet2(k4, v3) {
    const d3 = await db();
    if (!d3) {
      memory.set(k4, v3);
      return;
    }
    await tx("readwrite", (s3) => {
      s3.put(v3, k4);
    });
  }
  async function idbDel(k4) {
    const d3 = await db();
    if (!d3) {
      memory.delete(k4);
      return;
    }
    await tx("readwrite", (s3) => {
      s3.delete(k4);
    });
  }
  async function idbKeys() {
    const d3 = await db();
    if (!d3) return [...memory.keys()];
    return reqValue(d3.transaction(STORE, "readonly").objectStore(STORE).getAllKeys());
  }
  var gmIndexKey = (plugin) => `${GM_PREFIX}${plugin}${SEP}__keys`;
  var gmKey = (plugin, key) => `${GM_PREFIX}${plugin}${SEP}${key}`;
  var gmMem = /* @__PURE__ */ new Map();
  var gmGet = (k4, d3) => GM2.get ? GM2.get(k4, d3) : gmMem.has(k4) ? gmMem.get(k4) : d3;
  var gmSet = (k4, v3) => GM2.set ? GM2.set(k4, v3) : gmMem.set(k4, v3);
  var gmDel = (k4) => GM2.del ? GM2.del(k4) : gmMem.delete(k4);
  var gmIndex = (plugin) => {
    const v3 = gmGet(gmIndexKey(plugin), []);
    return Array.isArray(v3) ? v3 : [];
  };
  var clone = (v3) => v3 === void 0 ? void 0 : typeof structuredClone === "function" ? structuredClone(v3) : JSON.parse(JSON.stringify(v3));
  var stores = /* @__PURE__ */ new Map();
  function dataStoreFor(plugin) {
    if (stores.has(plugin)) return stores.get(plugin);
    const k4 = (key) => `${plugin}${SEP}${String(key)}`;
    const global = Object.freeze({
      async get(key, fallback2) {
        const v3 = gmGet(gmKey(plugin, key), void 0);
        return v3 === void 0 ? fallback2 : clone(v3);
      },
      async set(key, value) {
        gmSet(gmKey(plugin, key), clone(value));
        const idx = gmIndex(plugin);
        if (!idx.includes(String(key))) gmSet(gmIndexKey(plugin), [...idx, String(key)]);
      },
      async del(key) {
        gmDel(gmKey(plugin, key));
        gmSet(gmIndexKey(plugin), gmIndex(plugin).filter((x4) => x4 !== String(key)));
      },
      async keys() {
        return gmIndex(plugin);
      },
      async clear() {
        for (const key of gmIndex(plugin)) gmDel(gmKey(plugin, key));
        gmDel(gmIndexKey(plugin));
      }
    });
    const store = Object.freeze({
      async get(key, fallback2) {
        try {
          const v3 = await idbGet2(k4(key));
          return v3 === void 0 ? fallback2 : v3;
        } catch (e3) {
          logger32.error(`${plugin} 读取数据失败`, e3);
          return fallback2;
        }
      },
      async set(key, value) {
        await idbSet2(k4(key), value);
      },
      async del(key) {
        await idbDel(k4(key));
      },
      async keys() {
        const p3 = `${plugin}${SEP}`;
        return (await idbKeys()).filter((x4) => typeof x4 === "string" && x4.startsWith(p3)).map((x4) => x4.slice(p3.length));
      },
      async clear() {
        for (const key of await this.keys()) await idbDel(k4(key));
      },
      global
    });
    stores.set(plugin, store);
    return store;
  }
  async function exportData(pluginNames) {
    const out = {};
    for (const name of pluginNames) {
      const s3 = dataStoreFor(name);
      const site = {}, glob = {};
      for (const key of await s3.keys()) site[key] = await s3.get(key);
      for (const key of await s3.global.keys()) glob[key] = await s3.global.get(key);
      if (Object.keys(site).length || Object.keys(glob).length) out[name] = { site, global: glob };
    }
    return out;
  }
  async function importData(data) {
    if (!data || typeof data !== "object") return;
    for (const [name, v3] of Object.entries(data)) {
      const s3 = dataStoreFor(name);
      await s3.clear();
      await s3.global.clear();
      for (const [key, val] of Object.entries(v3?.site || {})) await s3.set(key, val);
      for (const [key, val] of Object.entries(v3?.global || {})) await s3.global.set(key, val);
    }
  }
  async function pruneData(keepNames) {
    const keep = new Set(keepNames);
    const idb = W3.indexedDB || (typeof indexedDB !== "undefined" ? indexedDB : null);
    if (typeof idb?.databases !== "function") return;
    try {
      if (!(await idb.databases()).some((d3) => d3.name === DATA_DB)) return;
    } catch {
      return;
    }
    try {
      for (const key of await idbKeys()) {
        if (typeof key !== "string") continue;
        const name = key.split(SEP)[0];
        if (!keep.has(name)) await idbDel(key);
      }
    } catch (e3) {
      logger32.debug("清理插件数据失败", e3);
    }
  }

  // .build-deps/UserscriptPP/core/lib/plugin-errors.js
  var logger33 = new Logger("Plugins", "#a7f3d0");
  var stats = /* @__PURE__ */ new Map();
  var listeners5 = /* @__PURE__ */ new Set();
  var BREAKER_LIMIT = 10;
  var BREAKER_WINDOW_MS = 3e4;
  var breaker = null;
  var setBreaker = (fn2) => {
    breaker = fn2;
  };
  var onPluginError = (fn2) => {
    listeners5.add(fn2);
    return () => listeners5.delete(fn2);
  };
  var tripListeners = /* @__PURE__ */ new Set();
  var onPluginTripped = (fn2) => {
    tripListeners.add(fn2);
    return () => tripListeners.delete(fn2);
  };
  function reportPluginError(plugin, where, err) {
    if (!plugin) {
      logger33.error(`${where} 出错`, err);
      return;
    }
    let s3 = stats.get(plugin);
    if (!s3) stats.set(plugin, s3 = { count: 0, last: null, recent: [], tripped: false });
    const now2 = Date.now();
    s3.count++;
    s3.last = { where, message: String(err?.message ?? err).slice(0, 300), at: now2 };
    s3.recent = [...s3.recent.filter((t3) => now2 - t3 < BREAKER_WINDOW_MS), now2];
    logger33.error(`${plugin}(${where})出错`, err);
    for (const fn2 of [...listeners5]) {
      try {
        fn2(plugin, s3);
      } catch {
      }
    }
    if (!s3.tripped && s3.recent.length >= BREAKER_LIMIT && breaker) {
      s3.tripped = true;
      let stopped = false;
      try {
        stopped = breaker(plugin, s3) !== false;
      } catch (e3) {
        logger33.error(`停用 ${plugin} 失败`, e3);
      }
      if (stopped) {
        logger33.warn(`${plugin} 在 ${BREAKER_WINDOW_MS / 1e3} 秒内出错 ${BREAKER_LIMIT} 次,本页已停用`);
        for (const fn2 of [...tripListeners]) {
          try {
            fn2(plugin, s3);
          } catch {
          }
        }
      } else s3.tripped = false;
    }
  }
  function guard(plugin, where, fn2, rethrow = false, live2 = null) {
    if (typeof fn2 !== "function" || !plugin) return fn2;
    return function(...a3) {
      if (live2 && !live2()) return void 0;
      let r3;
      try {
        r3 = fn2.apply(this, a3);
      } catch (e3) {
        reportPluginError(plugin, where, e3);
        if (rethrow) throw e3;
        return void 0;
      }
      if (r3 && typeof r3.then === "function") {
        const report2 = (e3) => {
          if (!live2 || live2()) reportPluginError(plugin, where, e3);
        };
        return rethrow ? r3.then(void 0, (e3) => {
          report2(e3);
          throw e3;
        }) : r3.then(void 0, report2);
      }
      return r3;
    };
  }
  function pluginErrorStats() {
    return [...stats.entries()].map(([name, s3]) => ({ name, count: s3.count, last: s3.last, tripped: s3.tripped })).sort((a3, b3) => b3.count - a3.count);
  }
  var pluginErrorsOf = (name) => {
    const s3 = stats.get(name);
    return s3 ? { count: s3.count, last: s3.last, tripped: s3.tripped } : null;
  };
  function resetBreaker(name) {
    const s3 = stats.get(name);
    if (s3) {
      s3.recent = [];
      s3.tripped = false;
    }
  }

  // .build-deps/UserscriptPP/core/lib/scope.js
  var logger34 = new Logger("Scope", "#a5b4fc");
  var scopes = /* @__PURE__ */ new Map();
  var current4 = null;
  var currentOwner = () => current4;
  function runAs(name, fn2) {
    const prev = current4;
    current4 = name;
    try {
      return fn2();
    } finally {
      current4 = prev;
    }
  }
  var runUnowned = (fn2) => runAs(null, fn2);
  function bindTo(name, where, fn2, rethrow = false) {
    if (typeof fn2 !== "function") return fn2;
    const s3 = scopes.get(name);
    const live2 = s3 ? s3.live : () => false;
    return guard(name, where, function(...a3) {
      const prev = current4;
      current4 = name;
      try {
        return fn2.apply(this, a3);
      } finally {
        current4 = prev;
      }
    }, rethrow, live2);
  }
  function adopt3(fn2, fallback2) {
    if (typeof fn2 !== "function") return fn2;
    const owner = current4;
    const scope = owner ? scopes.get(owner) : null;
    return function(...a3) {
      if (scope && !scope.live()) return fallback2 ? fallback2.apply(this, a3) : void 0;
      const prev = current4;
      current4 = owner;
      try {
        return fn2.apply(this, a3);
      } finally {
        current4 = prev;
      }
    };
  }
  function createScope(name) {
    const list2 = /* @__PURE__ */ new Set();
    const ac = typeof AbortController === "function" ? new AbortController() : null;
    let disposed = false, suspended = false;
    const live2 = () => !disposed && !suspended;
    const register = (fn2) => {
      if (typeof fn2 !== "function") return fn2;
      if (disposed) {
        try {
          fn2();
        } catch (e3) {
          logger34.error(`${name} 清理出错`, e3);
        }
        return fn2;
      }
      list2.add(fn2);
      return fn2;
    };
    const unregister = (fn2) => list2.delete(fn2);
    const own = (off) => {
      if (typeof off !== "function") return off;
      let done = false;
      const once = () => {
        if (done) return;
        done = true;
        list2.delete(once);
        off();
      };
      register(once);
      return once;
    };
    const as = (fn2) => typeof fn2 === "function" ? function(...a3) {
      const prev = current4;
      current4 = name;
      try {
        return fn2.apply(this, a3);
      } finally {
        current4 = prev;
      }
    } : fn2;
    const g5 = (where, fn2) => guard(name, where, as(fn2), false, live2);
    const t3 = (where, fn2) => guard(name, where, as(fn2), true, live2);
    const unownedNext = (next) => (...x4) => runUnowned(() => next(...x4));
    const insteadOf = (fn2) => typeof fn2 === "function" ? guard(name, "patch:instead", as((args, next, self) => live2() ? fn2(args, unownedNext(next), self) : runUnowned(() => next(...args))), true) : fn2;
    const wrapHooks = (kind, hooks2) => hooks2 && typeof hooks2 === "object" ? Object.fromEntries(Object.entries(hooks2).map(([k4, v3]) => [k4, t3(`${kind}:${k4}`, v3)])) : hooks2;
    const wrapItem = (slot, def) => def && typeof def === "object" ? {
      ...def,
      ...Object.fromEntries(["onClick", "onSelect"].filter((k4) => typeof def[k4] === "function").map((k4) => [k4, g5(`${slot}:${k4}`, def[k4])])),
      ...Object.fromEntries(["render", "patch"].filter((k4) => typeof def[k4] === "function" && !(def[k4].prototype && def[k4].prototype.isReactComponent)).map((k4) => [k4, as(def[k4])]))
    } : def;
    const slotGen = /* @__PURE__ */ new Map();
    const addOwnSlotItem = (slot, id, def) => {
      const k4 = `${slot}\0${id}`;
      const prev = slotGen.get(k4);
      if (prev) unregister(prev.once);
      addSlotItem(slot, id, wrapItem(slot, def));
      const rec = {};
      rec.once = own(() => {
        if (slotGen.get(k4) !== rec) return;
        slotGen.delete(k4);
        removeSlotItem(slot, id);
      });
      slotGen.set(k4, rec);
      return rec.once;
    };
    const ctx = {
      plugin: name,
      get signal() {
        return ac?.signal;
      },
      get disposed() {
        return disposed;
      },
      /** 插件是否还在运行(没停止、没被熔断);异步工作完成后可以据此决定要不要继续 */
      get live() {
        return live2();
      },
      get pending() {
        return list2.size;
      },
      register,
      // 插件给的回调都包一层,出错记到本插件名下(见 plugin-errors.js)。返回值有意义的(网络改写、渲染钩子、方法补丁)照常抛给调用方
      observe: (selector, opts = {}) => own(observe2(selector, { ...opts, added: g5("observe", opts.added), removed: g5("observe", opts.removed) })),
      onRouteChange: (fn2) => own(onRouteChange4(g5("route", fn2))),
      onRequest: (m3, fn2) => own(onRequest(m3, g5("onRequest", fn2))),
      onResponse: (m3, fn2) => own(onResponse(m3, g5("onResponse", fn2))),
      rewriteRequest: (m3, fn2) => own(rewriteRequest(m3, t3("rewriteRequest", fn2))),
      rewriteResponse: (m3, fn2) => own(rewriteResponse(m3, t3("rewriteResponse", fn2))),
      onWebSocket: (m3, hooks2) => own(onWebSocket(m3, wrapHooks("WebSocket", hooks2))),
      onEventSource: (m3, hooks2) => own(onEventSource(m3, wrapHooks("EventSource", hooks2))),
      addRenderHook: (type, fn2) => own(addRenderHook(type, t3("renderHook", fn2))),
      subscribe: (ev, fn2) => own(subscribe(ev, g5(`event:${ev}`, fn2))),
      onSlotChange: (slot, fn2) => own(onSlotChange(slot, g5(`slot:${slot}`, fn2))),
      addSlotItem: addOwnSlotItem,
      patch: (obj, method, hooks2) => own(patchMethod(obj, method, hooks2 && typeof hooks2 === "object" ? Object.fromEntries(Object.entries(hooks2).map(([k4, v3]) => [k4, k4 === "instead" ? insteadOf(v3) : t3(`patch:${method}`, v3)])) : hooks2)),
      listen: (target2, type, fn2, opts) => {
        if (!target2?.addEventListener) return () => {
        };
        const wrapped2 = typeof fn2 === "function" ? g5(`listen:${type}`, fn2) : fn2;
        target2.addEventListener(type, wrapped2, opts);
        return own(() => target2.removeEventListener(type, wrapped2, opts));
      },
      setTimeout: (fn2, ms, ...a3) => {
        let off = null;
        const run = g5("timer", fn2);
        const id = W3.setTimeout(() => {
          off?.();
          run(...a3);
        }, ms);
        off = own(() => W3.clearTimeout(id));
        return off;
      },
      setInterval: (fn2, ms, ...a3) => {
        const run = g5("interval", fn2);
        const id = W3.setInterval(() => run(...a3), ms);
        return own(() => W3.clearInterval(id));
      },
      /** 插件自己捕获的错误也可以记到自己名下 */
      reportError: (err, where = "reported") => reportPluginError(name, where, err),
      get data() {
        return dataStoreFor(name);
      }
    };
    const dispose = () => {
      if (disposed) return;
      disposed = true;
      try {
        ac?.abort();
      } catch {
      }
      const fns = [...list2].reverse();
      list2.clear();
      runUnowned(() => {
        for (const fn2 of fns) {
          try {
            fn2();
          } catch (e3) {
            logger34.error(`${name} 清理出错`, e3);
          }
        }
      });
    };
    const suspend = () => {
      suspended = true;
    };
    return { ctx, dispose, register, unregister, suspend, live: live2, addSlotItem: addOwnSlotItem };
  }
  function openScope(name) {
    scopes.get(name)?.dispose();
    const s3 = createScope(name);
    scopes.set(name, s3);
    return s3.ctx;
  }
  function closeScope(name) {
    const s3 = scopes.get(name);
    if (!s3) return;
    scopes.delete(name);
    s3.dispose();
  }
  var getScope = (name) => scopes.get(name)?.ctx ?? null;
  var addScopedSlotItem = (name, slot, id, def) => scopes.get(name)?.addSlotItem(slot, id, def) ?? null;
  var suspendScope = (name) => scopes.get(name)?.suspend();
  function ownByCurrent(off) {
    if (!current4 || typeof off !== "function") return off;
    const s3 = scopes.get(current4);
    if (!s3) return off;
    let done = false;
    const once = () => {
      if (done) return;
      done = true;
      s3.unregister(once);
      off();
    };
    s3.register(once);
    return once;
  }

  // .build-deps/UserscriptPP/core/lib/commands.js
  var logger35 = new Logger("Commands", "#bef264");
  var commands = /* @__PURE__ */ new Map();
  var listeners6 = /* @__PURE__ */ new Set();
  var emit2 = () => {
    for (const l3 of [...listeners6]) {
      try {
        l3();
      } catch {
      }
    }
  };
  var subscribeCommands = (fn2) => {
    listeners6.add(fn2);
    return () => listeners6.delete(fn2);
  };
  function registerCommand(def) {
    if (!def?.id || typeof def.run !== "function") throw new Error("registerCommand 需要 id 和 run");
    const id = String(def.id);
    commands.set(id, { ...def, id, name: def.name || id });
    emit2();
    return () => {
      if (commands.get(id)?.run === def.run) {
        commands.delete(id);
        emit2();
      }
    };
  }
  var getCommands = () => [...commands.values()].filter((c3) => {
    try {
      return c3.when ? !!c3.when() : true;
    } catch {
      return false;
    }
  });
  var getCommand = (id) => commands.get(id) ?? null;
  var sys = () => PlainSettings.plugins.Settings ??= {};
  var userKeybinds = () => sys().keybinds && typeof sys().keybinds === "object" ? sys().keybinds : {};
  function keyFor(id) {
    const u3 = userKeybinds();
    if (Object.prototype.hasOwnProperty.call(u3, id)) return u3[id] || "";
    return normalizeCombo(commands.get(id)?.defaultKey || "");
  }
  function setKeybind(id, combo) {
    Settings.plugins.Settings.keybinds = { ...userKeybinds(), [id]: normalizeCombo(combo || "") };
  }
  function resetKeybind(id) {
    const next = { ...userKeybinds() };
    delete next[id];
    Settings.plugins.Settings.keybinds = next;
  }
  function conflictsOf(id) {
    const k4 = keyFor(id);
    if (!k4) return [];
    return getCommands().filter((c3) => c3.id !== id && keyFor(c3.id) === k4).map((c3) => c3.id);
  }
  async function runCommand(id) {
    const c3 = commands.get(id);
    if (!c3) return false;
    try {
      await c3.run();
      const usage = { ...sys().commandUsage || {} };
      usage[id] = (usage[id] || 0) + 1;
      Settings.plugins.Settings.commandUsage = usage;
      return true;
    } catch (e3) {
      logger35.error(`命令 ${c3.name} 出错`, e3);
      return false;
    }
  }
  var usageOf = (id) => sys().commandUsage?.[id] || 0;
  var MODS = ["Ctrl", "Alt", "Shift", "Meta"];
  var keyName = (k4) => k4 === " " ? "Space" : k4.length === 1 ? k4.toUpperCase() : k4;
  function normalizeCombo(s3) {
    if (!s3) return "";
    const parts = String(s3).split("+").map((x4) => x4.trim()).filter(Boolean);
    const mods = MODS.filter((m3) => parts.some((p3) => p3.toLowerCase() === m3.toLowerCase() || m3 === "Meta" && /^(cmd|command)$/i.test(p3) || m3 === "Ctrl" && /^control$/i.test(p3)));
    const key = parts.find((p3) => !MODS.some((m3) => m3.toLowerCase() === p3.toLowerCase()) && !/^(cmd|command|control)$/i.test(p3));
    return key ? [...mods, keyName(key)].join("+") : "";
  }
  function comboOf(e3) {
    if (["Control", "Alt", "Shift", "Meta"].includes(e3.key)) return "";
    let key = e3.code?.startsWith("Key") ? e3.code.slice(3) : e3.code?.startsWith("Digit") ? e3.code.slice(5) : e3.key;
    if (!key) return "";
    const mods = [e3.ctrlKey && "Ctrl", e3.altKey && "Alt", e3.shiftKey && "Shift", e3.metaKey && "Meta"].filter(Boolean);
    return [...mods, keyName(key)].join("+");
  }
  var isEditable2 = (el) => !!el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));
  var installed6 = false;
  var recording = null;
  function recordNextKey(cb) {
    recording = cb;
    return () => {
      if (recording === cb) recording = null;
    };
  }
  function installKeybinds() {
    if (installed6) return;
    installed6 = true;
    W3.document.addEventListener("keydown", (e3) => {
      const combo = comboOf(e3);
      if (!combo) return;
      if (recording) {
        const cb = recording;
        recording = null;
        e3.preventDefault();
        e3.stopPropagation();
        cb(combo === "Escape" ? null : combo);
        return;
      }
      const hasMod = e3.ctrlKey || e3.altKey || e3.metaKey;
      if (!hasMod && isEditable2(e3.composedPath?.()[0] || e3.target)) return;
      const hit = getCommands().find((c3) => keyFor(c3.id) === combo);
      if (!hit) return;
      e3.preventDefault();
      e3.stopPropagation();
      runCommand(hit.id);
    }, true);
  }

  // .build-deps/UserscriptPP/core/lib/interceptors.js
  var logger36 = new Logger("Interceptors", "#fca5a5");
  var chains = /* @__PURE__ */ new Map();
  var declared = /* @__PURE__ */ new Set();
  function setSiteInterceptors(list2) {
    declared = new Set(Array.isArray(list2) ? list2 : []);
  }
  function addInterceptor(name, fn2, { id = "", order = 0 } = {}) {
    if (typeof fn2 !== "function") return () => {
    };
    if (!declared.has(name)) logger36.debug(`登记了当前站点没有声明的拦截器 ${name}`);
    let list2 = chains.get(name);
    if (!list2) chains.set(name, list2 = []);
    const entry2 = { id, fn: fn2, order };
    list2.push(entry2);
    list2.sort((a3, b3) => a3.order - b3.order);
    return () => {
      const i3 = list2.indexOf(entry2);
      if (i3 >= 0) list2.splice(i3, 1);
    };
  }
  var hasInterceptors = (name) => !!chains.get(name)?.length;
  var withTimeout = (p3, ms) => new Promise((resolve, reject) => {
    const t3 = setTimeout(() => reject(new Error(`超过 ${ms} 毫秒`)), ms);
    Promise.resolve(p3).then((v3) => {
      clearTimeout(t3);
      resolve(v3);
    }, (e3) => {
      clearTimeout(t3);
      reject(e3);
    });
  });
  async function runInterceptors(name, value, { timeout = 3e3 } = {}) {
    let cur = value;
    for (const { id, fn: fn2 } of [...chains.get(name) || []]) {
      let r3;
      try {
        r3 = await withTimeout(fn2(cur), timeout);
      } catch (e3) {
        logger36.error(`拦截器 ${name}(${id})出错或超时,已跳过`, e3);
        continue;
      }
      if (r3 === void 0) continue;
      if (r3 && typeof r3 === "object" && r3.cancel === true) return { value: cur, cancelled: true, by: id };
      cur = r3;
    }
    return { value: cur, cancelled: false, by: null };
  }

  // .build-deps/UserscriptPP/core/lib/settings-pages.js
  var pages = /* @__PURE__ */ new Map();
  var listeners7 = /* @__PURE__ */ new Set();
  var emit3 = () => {
    for (const l3 of [...listeners7]) {
      try {
        l3();
      } catch {
      }
    }
  };
  var subscribeSettingsPages = (fn2) => {
    listeners7.add(fn2);
    return () => listeners7.delete(fn2);
  };
  function registerSettingsPage(def) {
    if (!def?.id || !def.component) throw new Error("registerSettingsPage 需要 id 和 component");
    const key = String(def.id);
    const entry2 = { order: 0, ...def, key, id: `uspp_bloom_page_${key.replace(/[^\w-]/g, "_")}`, label: def.label || key, custom: true };
    pages.set(key, entry2);
    emit3();
    return () => {
      if (pages.get(key) === entry2) {
        pages.delete(key);
        emit3();
      }
    };
  }
  var getRegisteredPages = () => [...pages.values()].sort((a3, b3) => (a3.order ?? 0) - (b3.order ?? 0));

  // .build-deps/UserscriptPP/core/lib/safemode.js
  var logger37 = new Logger("SafeMode", "#fca5a5");
  var LEGACY_BOOT_KEY = "UserscriptPPBoot";
  var BOOT_KEY2 = `UserscriptPPBoot:${SCRIPT_ID}`;
  var RAPID_MS = 2 * 60 * 1e3;
  var mem = /* @__PURE__ */ new Map();
  var storageOk = true;
  var ss = () => {
    try {
      return W3.sessionStorage || null;
    } catch {
      return null;
    }
  };
  var read = () => {
    try {
      const s3 = ss();
      if (!s3) {
        storageOk = false;
        return mem.get(BOOT_KEY2) || {};
      }
      const v3 = JSON.parse(s3.getItem(BOOT_KEY2) || "null");
      return v3 && typeof v3 === "object" ? v3 : {};
    } catch {
      storageOk = false;
      return mem.get(BOOT_KEY2) || {};
    }
  };
  var write = (v3) => {
    mem.set(BOOT_KEY2, v3);
    try {
      const s3 = ss();
      if (s3) s3.setItem(BOOT_KEY2, JSON.stringify(v3));
      else storageOk = false;
    } catch {
      storageOk = false;
    }
  };
  var bootTrackingAvailable = () => storageOk;
  var active4 = false;
  var reason = null;
  var previous = {};
  var state = {};
  var failedThisBoot = false;
  var healthy = false;
  var isSafeMode = () => active4;
  var safeModeReason = () => reason;
  var lastBootInfo = () => ({ lastPlugin: previous.lastPlugin ?? null, failed: previous.failed ?? [] });
  var save4 = (v3) => {
    state = v3;
    write(v3);
  };
  function beginBoot() {
    previous = read();
    try {
      if (GM2.del && GM2.get && GM2.get(LEGACY_BOOT_KEY, null) != null) GM2.del(LEGACY_BOOT_KEY);
    } catch {
    }
    const now2 = Date.now();
    const hash = (() => {
      try {
        return W3.location.hash.includes("uspp-bloom-safe");
      } catch {
        return false;
      }
    })();
    const rapid = previous.pending && now2 - (previous.at || 0) < RAPID_MS;
    const pending3 = rapid ? previous.pending || 0 : 0;
    if (previous.force) {
      active4 = true;
      reason = "manual";
    } else if (hash) {
      active4 = true;
      reason = "url";
    } else if (pending3 >= 2) {
      active4 = true;
      reason = "crash";
    }
    save4({ pending: active4 ? 0 : pending3 + 1, at: now2, lastPlugin: null, failed: [] });
    if (active4) logger37.warn(`已进入安全模式(${reason}):只启动必需插件`);
  }
  function markBootHealthy(delay = 1e4) {
    const done = () => {
      if (healthy) return;
      healthy = true;
      if (state.pending) save4({ ...state, pending: 0 });
    };
    setTimeout(done, delay);
    try {
      W3.addEventListener("pagehide", () => {
        if (!failedThisBoot) done();
      }, { once: true });
    } catch {
    }
  }
  function noteStarting(name) {
    if (!state.pending || state.lastPlugin === name) return;
    save4({ ...state, lastPlugin: name });
  }
  function noteFailed(name) {
    failedThisBoot = true;
    save4({ ...state, failed: [.../* @__PURE__ */ new Set([...state.failed || [], name])].slice(-10) });
  }
  function reloadInSafeMode() {
    save4({ ...state, force: true });
    W3.location.reload();
  }
  function exitSafeMode() {
    write({ pending: 0, at: Date.now() });
    try {
      if (W3.location.hash.includes("uspp-bloom-safe")) W3.location.hash = "";
    } catch {
    }
    W3.location.reload();
  }

  // .build-deps/UserscriptPP/core/lib/plugins.js
  var perfNow = () => typeof performance !== "undefined" ? performance.now() : Date.now();
  var logger38 = new Logger("PluginManager", "#a5b4fc");
  var StartAt2 = Object.freeze({
    Init: "Init",
    DOMContentLoaded: "DOMContentLoaded",
    SiteReady: "SiteReady",
    // 旧名:Turbopack 站点上"模块稳定"就是站点就绪
    TurbopackReady: "SiteReady"
  });
  var OptionType2 = Object.freeze({
    STRING: 0,
    NUMBER: 1,
    BIGINT: 2,
    BOOLEAN: 3,
    SELECT: 4,
    SLIDER: 5,
    COMPONENT: 6,
    CUSTOM: 7
  });
  var plugins2 = {};
  var reachedStages = /* @__PURE__ */ new Set();
  var runtimeRegistered = /* @__PURE__ */ new Set();
  var otherSites = /* @__PURE__ */ new Set();
  var cleanup2 = /* @__PURE__ */ new Map();
  var definePlugin2 = (def) => def;
  function definePluginSettings2(def, checks) {
    const ds = {
      def,
      checks: checks ?? {},
      pluginName: null,
      get store() {
        if (!this.pluginName) throw new Error("插件注册前不能访问 settings.store");
        return Settings.plugins[this.pluginName];
      },
      get plain() {
        if (!this.pluginName) throw new Error("插件注册前不能访问 settings.plain");
        return PlainSettings.plugins[this.pluginName] ??= {};
      },
      use(keys) {
        const React = getReact();
        const [, force] = React.useReducer((x4) => x4 + 1, 0);
        const name = this.pluginName;
        React.useEffect(() => {
          const prefix = `plugins.${name}.`;
          const fn2 = (_3, path) => {
            const key = path.slice(prefix.length).split(".")[0];
            if (!keys || keys.includes(key)) force();
          };
          SettingsStore.addPrefixChangeListener(prefix, fn2);
          return () => SettingsStore.removePrefixChangeListener(prefix, fn2);
        }, [name]);
        return this.store;
      },
      withPrivateSettings() {
        return this;
      }
    };
    return ds;
  }
  function getSettingDefault(setting) {
    if (!setting) return void 0;
    if (setting.type === OptionType2.SELECT) return setting.options?.find((o3) => o3.default)?.value;
    return setting.default;
  }
  setPluginRegistry((name) => !!plugins2[name]);
  setDefaultResolver((pluginName, key) => {
    if (key === "enabled") return void 0;
    const s3 = plugins2[pluginName]?.settings?.def?.[key];
    return getSettingDefault(s3);
  });
  var supported = (p3) => !(p3.chromiumOnly && !isChromium());
  function intentOn(name) {
    const p3 = plugins2[name];
    if (!p3 || !supported(p3)) return false;
    if (p3.required) return true;
    const stored = PlainSettings.plugins[name]?.enabled;
    if (typeof stored === "boolean") return stored;
    return !!p3.enabledByDefault;
  }
  function dependencyClosure() {
    const need = /* @__PURE__ */ new Set();
    const visit2 = (name) => {
      for (const d3 of plugins2[name]?.dependencies || []) {
        if (!plugins2[d3] || need.has(d3)) continue;
        need.add(d3);
        visit2(d3);
      }
    };
    for (const name of Object.keys(plugins2)) if (intentOn(name)) visit2(name);
    return need;
  }
  function isPluginEnabled2(name) {
    const p3 = plugins2[name];
    if (!p3 || !supported(p3)) return false;
    return intentOn(name) || dependencyClosure().has(name);
  }
  var isEnabledAsDependency = (name) => !!plugins2[name] && supported(plugins2[name]) && !intentOn(name) && dependencyClosure().has(name);
  function dependentsOf(name) {
    const out = [];
    for (const p3 of Object.values(plugins2)) {
      if (p3.name === name || !isPluginEnabled2(p3.name)) continue;
      if (allDependencies(p3).has(name)) out.push(p3.name);
    }
    return out;
  }
  function allDependencies(p3, seen2 = /* @__PURE__ */ new Set()) {
    for (const d3 of p3.dependencies || []) {
      if (seen2.has(d3) || !plugins2[d3]) continue;
      seen2.add(d3);
      allDependencies(plugins2[d3], seen2);
    }
    return seen2;
  }
  var pluginHasPatches = (p3) => Array.isArray(p3.patches) && p3.patches.length > 0;
  function bindMethods(p3) {
    for (const k4 of Object.keys(p3)) {
      if (k4 === "start" || k4 === "stop") continue;
      const v3 = p3[k4];
      if (typeof v3 === "function" && !v3.$$uspp_bloom_Bound && !(v3.prototype && v3.prototype.isReactComponent) && k4 !== "icon") {
        const bound2 = v3.bind(p3);
        Object.defineProperty(bound2, "$$uspp_bloom_Bound", { value: true });
        p3[k4] = bound2;
      }
    }
  }
  function addPlugin(def, { runtime: runtime2 = false } = {}) {
    if (!def || !def.name) throw new Error("插件必须有 name");
    if (plugins2[def.name]) return false;
    if (def.dev && true) return false;
    if (def.site == null) def.site = runtime2 ? getSite().id : "*";
    if (def.site !== "*" && def.site !== getSite().id) {
      otherSites.add(def.name);
      if (runtime2) logger38.warn(`${def.name} 属于站点 ${def.site},不是当前站点,未注册`);
      return false;
    }
    const p3 = def;
    p3.started = false;
    if (p3.settings) p3.settings.pluginName = p3.name;
    bindMethods(p3);
    PlainSettings.plugins[p3.name] ??= {};
    plugins2[p3.name] = p3;
    if (runtime2) runtimeRegistered.add(p3.name);
    return true;
  }
  var patchesNotApplicable = /* @__PURE__ */ new Set();
  var siteHasDriver = () => !!getSite().driver;
  function patchPlan() {
    const plan = {};
    if (!siteHasDriver()) return plan;
    for (const p3 of Object.values(plugins2)) {
      if (!pluginHasPatches(p3) || runtimeRegistered.has(p3.name)) continue;
      const on2 = isPluginEnabled2(p3.name) && (!isSafeMode() || !!p3.required);
      if (on2 || false) plan[p3.name] = on2;
    }
    return plan;
  }
  var bootPlan = null;
  var pendingReload = /* @__PURE__ */ new Set();
  function registerPatches() {
    if (bootPlan) return;
    for (const p3 of Object.values(plugins2)) {
      if (pluginHasPatches(p3) && !runtimeRegistered.has(p3.name) && !siteHasDriver()) patchesNotApplicable.add(p3.name);
    }
    bootPlan = patchPlan();
    for (const [name, enabled] of Object.entries(bootPlan)) {
      const p3 = plugins2[name];
      p3.patches.forEach((patch2, i3) => {
        try {
          addPatch(patch2, p3.name, { checkOnly: !enabled, key: `${p3.name}#${i3}` });
        } catch (e3) {
          logger38.error(`登记 ${p3.name} 的第 ${i3} 条补丁失败`, e3);
        }
      });
    }
  }
  var patchGated = (p3) => !!bootPlan && siteHasDriver() && pluginHasPatches(p3) && !runtimeRegistered.has(p3.name);
  var patchesLive = (p3) => bootPlan?.[p3.name] === true;
  var bootChecked = false;
  var bootEnabled = /* @__PURE__ */ new Map();
  var bootSettings = /* @__PURE__ */ new Map();
  function computeReload() {
    const out = /* @__PURE__ */ new Set();
    if (bootPlan) {
      const now2 = patchPlan();
      for (const name of /* @__PURE__ */ new Set([...Object.keys(bootPlan), ...Object.keys(now2)])) if (!!bootPlan[name] !== !!now2[name]) out.add(name);
    }
    for (const [name, was] of bootEnabled) if (plugins2[name] && was !== isPluginEnabled2(name)) out.add(name);
    for (const [k4, was] of bootSettings) {
      const i3 = k4.indexOf(".");
      const name = k4.slice(0, i3), key = k4.slice(i3 + 1);
      if (plugins2[name] && JSON.stringify(PlainSettings.plugins[name]?.[key] ?? null) !== JSON.stringify(was ?? null)) out.add(name);
    }
    return out;
  }
  function refreshReload() {
    if (!bootChecked) return [];
    const next = computeReload();
    const added = [...next].filter((n2) => !pendingReload.has(n2));
    const changed = added.length || [...pendingReload].some((n2) => !next.has(n2));
    pendingReload.clear();
    for (const n2 of next) pendingReload.add(n2);
    if (changed) dispatch(Events.RELOAD_NEEDED, { reason: "settings", plugins: [...pendingReload], added });
    return added;
  }
  var restartKeys = (p3) => Object.entries(p3?.settings?.def || {}).filter(([, s3]) => s3 && s3.restartNeeded).map(([k4]) => k4);
  function bootSnapshot() {
    if (bootChecked) return;
    for (const p3 of Object.values(plugins2)) {
      if (p3.requiresRestart) bootEnabled.set(p3.name, isPluginEnabled2(p3.name));
      for (const k4 of restartKeys(p3)) bootSettings.set(`${p3.name}.${k4}`, JSON.parse(JSON.stringify(PlainSettings.plugins[p3.name]?.[k4] ?? null)));
    }
    bootChecked = true;
  }
  var checkReload = () => refreshReload();
  function noteRestartSetting(name, key, before) {
    const k4 = `${name}.${key}`;
    if (!bootSettings.has(k4)) bootSettings.set(k4, before);
    return refreshReload();
  }
  function checkPatchPlan() {
    bootSnapshot();
    const added = [...computeReload()].filter((n2) => !pendingReload.has(n2));
    for (const n2 of computeReload()) pendingReload.add(n2);
    if (added.length) logger38.info(`补丁要重新加载页面才生效:${added.join(", ")}`);
    return added;
  }
  function pluginSlots(p3) {
    const out = { ...p3.slots || {} };
    const aliases2 = getSite().pluginAliases || {};
    for (const [field, map] of Object.entries(aliases2)) {
      if (p3[field] == null || typeof map !== "function") continue;
      let extra = null;
      try {
        extra = map(p3[field], p3);
      } catch (e3) {
        logger38.error(`${p3.name}.${field} 转换失败`, e3);
      }
      for (const [slot, v3] of Object.entries(extra || {})) {
        if (v3 == null) continue;
        out[slot] = out[slot] ? [].concat(out[slot], v3) : v3;
      }
    }
    return out;
  }
  function track(name, fn2) {
    let list2 = cleanup2.get(name);
    if (!list2) cleanup2.set(name, list2 = []);
    list2.push(fn2);
  }
  function runCleanup(name) {
    const list2 = cleanup2.get(name) || [];
    cleanup2.delete(name);
    for (const fn2 of list2.reverse()) {
      try {
        fn2();
      } catch (e3) {
        logger38.error(`${name} 清理出错`, e3);
      }
    }
  }
  function subscribeZustand(p3) {
    for (const [storeName, conf] of Object.entries(p3.zustand || {})) {
      let unsub = null, cancelled = false;
      const attach = (store2) => {
        if (cancelled) return;
        const handler = bindTo(p3.name, `zustand:${storeName}`, (cur, prev) => conf.handler.call(p3, cur, prev));
        if (conf.selector) {
          if (store2.subscribe.length >= 2) {
            try {
              unsub = store2.subscribe(conf.selector, handler);
              if (typeof unsub === "function") return;
            } catch {
            }
          }
          let last3 = conf.selector(store2.getState());
          unsub = store2.subscribe((state3) => {
            const next = conf.selector(state3);
            if (Object.is(next, last3)) return;
            const prev = last3;
            last3 = next;
            handler(next, prev);
          });
        } else {
          unsub = store2.subscribe(handler);
        }
      };
      const store = findStore(storeName);
      let cancelWait = null;
      if (store) attach(store);
      else cancelWait = waitFor(filters.byStoreName(storeName), (m3) => {
        const key = "use" + storeName.replace(/^use/, "").replace(/Store$/, "") + "Store";
        attach(m3[key]);
      });
      track(p3.name, () => {
        cancelled = true;
        cancelWait?.();
        if (typeof unsub === "function") unsub();
      });
    }
  }
  function startPlugin2(p3, stack2 = []) {
    if (typeof p3 === "string") p3 = plugins2[p3];
    if (!p3) return false;
    if (p3.started) return true;
    if (diag.disablePlugins.includes(p3.name)) {
      trace("plugin.start.skipped", p3.name);
      return false;
    }
    trace("plugin.start", p3.name);
    if (stack2.includes(p3.name)) {
      logger38.error(`发现循环依赖:${[...stack2, p3.name].join(" -> ")}`);
      return false;
    }
    for (const dep of p3.dependencies || []) {
      const d3 = plugins2[dep];
      if (!d3) {
        logger38.warn(`${p3.name} 依赖的插件 ${dep} 不存在`);
        return false;
      }
      if (!d3.started) {
        logger38.debug(`${p3.name} 依赖的插件 ${dep} 没在运行,暂不启动`);
        return false;
      }
    }
    noteStarting(p3.name);
    p3.startError = null;
    resetBreaker(p3.name);
    const t0 = perfNow();
    const ctx = openScope(p3.name);
    p3.suspended = false;
    let finishStart;
    p3.startSettled = new Promise((r3) => {
      finishStart = r3;
    });
    p3.finishStart = finishStart;
    ctx.fetchExternal = fetchExternalFor(p3.name, p3.connect);
    try {
      if (p3.managedStyle) {
        enableStyle(p3.managedStyle);
        if (!pluginHasPatches(p3)) track(p3.name, () => disableStyle(p3.managedStyle));
      }
      const started4 = runAs(p3.name, () => p3.start?.(ctx));
      if (started4 && typeof started4.then === "function") {
        const pr = p3.startPromise = Promise.resolve(started4).then(() => {
          if (p3.startPromise !== pr) return;
          const from = pluginPhase(p3);
          p3.startPromise = null;
          resetBreaker(p3.name);
          finishStart();
          phaseChanged([{ name: p3.name, from, to: pluginPhase(p3) }]);
        }, (e3) => {
          if (p3.startPromise !== pr) return;
          p3.startPromise = null;
          logger38.error(`启动 ${p3.name} 失败(async start)`, e3);
          afterReconcile(() => {
            if (!p3.started || p3.startPromise) return;
            const from = pluginPhase(p3);
            stopPlugin2(p3);
            p3.startError = e3;
            p3.startFailedAsync = true;
            noteFailed(p3.name);
            phaseChanged([{ name: p3.name, from, to: pluginPhase(p3) }]);
            reconcile(affectedBy(p3.name));
          });
        });
      } else finishStart();
      for (const c3 of p3.commands || []) {
        if (!c3) continue;
        track(p3.name, registerCommand({ ...c3, run: bindTo(p3.name, `command:${c3.id ?? c3.name}`, c3.run, true), id: String(c3.id ?? c3.name).includes(".") ? String(c3.id ?? c3.name) : `${p3.name}.${c3.id ?? c3.name}`, plugin: p3.name }));
      }
      for (const [name, fn2] of Object.entries(p3.interceptors || {})) {
        if (typeof fn2 === "function") track(p3.name, addInterceptor(name, bindTo(p3.name, `interceptor:${name}`, fn2.bind(p3), true), { id: p3.name }));
      }
      for (const page2 of p3.settingsPages || []) {
        if (page2) track(p3.name, registerSettingsPage({ ...page2, plugin: p3.name }));
      }
      const addDefSlots = () => {
        for (const [slot, value] of Object.entries(pluginSlots(p3))) {
          const list2 = Array.isArray(value) ? value : [value];
          list2.forEach((item, i3) => {
            if (!item) return;
            addScopedSlotItem(p3.name, slot, list2.length > 1 ? `${p3.name}:${i3}` : p3.name, item);
          });
        }
      };
      if (p3.startPromise) p3.startPromise.then(() => {
        if (p3.started && !p3.startPromise && getScope(p3.name) === ctx) addDefSlots();
      });
      else addDefSlots();
      for (const [ev, handler] of Object.entries(p3.events || {})) {
        const off = subscribe(ev, bindTo(p3.name, `event:${ev}`, (data) => handler.call(p3, data)));
        track(p3.name, off);
      }
      if (p3.zustand) subscribeZustand(p3);
      if (typeof p3.onSettingsChange === "function") {
        const prefix = `plugins.${p3.name}.`;
        const call2 = bindTo(p3.name, "onSettingsChange", (v3, path) => p3.onSettingsChange(v3, path));
        const fn2 = (v3, path) => {
          if (path !== `${prefix}enabled`) call2(v3, path);
        };
        SettingsStore.addPrefixChangeListener(prefix, fn2);
        track(p3.name, () => SettingsStore.removePrefixChangeListener(prefix, fn2));
      }
      p3.started = true;
      p3.tripped = false;
      resetBreaker(p3.name);
      p3.startMs = Math.round((perfNow() - t0) * 10) / 10;
      logger38.debug(`已启动 ${p3.name}(${p3.startMs} ms)`);
      return true;
    } catch (e3) {
      logger38.error(`启动 ${p3.name} 失败`, e3);
      p3.startError = e3;
      p3.startFailedAsync = false;
      noteFailed(p3.name);
      finishStart();
      try {
        runAs(p3.name, () => p3.stop?.(ctx));
      } catch (e22) {
        logger38.error(`${p3.name}.stop 出错`, e22);
      }
      runCleanup(p3.name);
      closeScope(p3.name);
      if (p3.managedStyle && !pluginHasPatches(p3)) disableStyle(p3.managedStyle);
      p3.started = false;
      return false;
    }
  }
  setBreaker((name) => {
    const p3 = plugins2[name];
    if (!p3 || p3.required || !p3.started) return false;
    const before = phasesOf([name, ...dependentsOf(name)]);
    p3.tripped = true;
    const names = [name, ...dependentsOf(name)];
    for (const n2 of names) {
      suspendScope(n2);
      if (plugins2[n2]) plugins2[n2].suspended = true;
    }
    phaseChanged(diffPhases(before));
    queueMicrotask(() => reconcile(names));
    return true;
  });
  function slowestStarts(limit = 5) {
    return Object.values(plugins2).filter((p3) => p3.started && typeof p3.startMs === "number").sort((a3, b3) => b3.startMs - a3.startMs).slice(0, limit).map((p3) => ({ name: p3.name, ms: p3.startMs }));
  }
  function stopPlugin2(p3) {
    if (typeof p3 === "string") p3 = plugins2[p3];
    if (!p3) return false;
    if (!p3.started) return true;
    try {
      runAs(p3.name, () => p3.stop?.(getScope(p3.name) ?? void 0));
    } catch (e3) {
      logger38.error(`${p3.name}.stop 出错`, e3);
    }
    runCleanup(p3.name);
    closeScope(p3.name);
    if (p3.managedStyle && !pluginHasPatches(p3)) {
      try {
        disableStyle(p3.managedStyle);
      } catch (e3) {
        logger38.error(e3);
      }
    }
    for (const sel of p3.cleanupSelectors || []) {
      try {
        document.querySelectorAll(sel).forEach((el) => el.remove());
      } catch (e3) {
        logger38.error(`${p3.name} 清理选择器 ${sel} 出错`, e3);
      }
    }
    p3.started = false;
    p3.startPromise = null;
    p3.suspended = false;
    p3.finishStart?.();
    logger38.debug(`已停止 ${p3.name}`);
    return true;
  }
  function shouldRun(p3, seen2 = /* @__PURE__ */ new Set()) {
    if (!isPluginEnabled2(p3.name)) return false;
    if (patchGated(p3) && !patchesLive(p3)) return false;
    if (isSafeMode() && !p3.required) return false;
    if (!reachedStages.has(p3.startAt ?? StartAt2.Init)) return false;
    if (p3.tripped) return false;
    for (const d3 of p3.dependencies || []) {
      const q4 = plugins2[d3];
      if (!q4 || seen2.has(d3)) return false;
      if (q4.startError && !q4.started) return false;
      if (!shouldRun(q4, /* @__PURE__ */ new Set([...seen2, p3.name]))) return false;
    }
    return true;
  }
  var depsRunning = (p3) => (p3.dependencies || []).every((d3) => plugins2[d3]?.started);
  function withRelated(names) {
    const out = new Set(names);
    for (let grew = true; grew; ) {
      grew = false;
      for (const n2 of [...out]) {
        const p3 = plugins2[n2];
        if (!p3) continue;
        for (const d3 of allDependencies(p3)) if (!out.has(d3)) {
          out.add(d3);
          grew = true;
        }
      }
      for (const q4 of Object.values(plugins2)) {
        if (out.has(q4.name)) continue;
        for (const d3 of allDependencies(q4)) if (out.has(d3)) {
          out.add(q4.name);
          grew = true;
          break;
        }
      }
    }
    return out;
  }
  function pluginPhase(p3) {
    if (typeof p3 === "string") p3 = plugins2[p3];
    if (!p3) return "missing";
    if (p3.tripped) return "tripped";
    if (p3.started && p3.suspended) return "blocked";
    if (p3.started) return p3.startPromise ? "starting" : "running";
    if (p3.startError) return "failed";
    if (!isPluginEnabled2(p3.name)) return patchGated(p3) && patchesLive(p3) ? "reloadToDisable" : "idle";
    if (patchGated(p3) && !patchesLive(p3)) return "reloadToEnable";
    if (isSafeMode() && !p3.required) return "safeMode";
    if (!reachedStages.has(p3.startAt ?? StartAt2.Init)) return "waiting";
    if ((p3.dependencies || []).some((d3) => !plugins2[d3]?.started)) return "blocked";
    return "idle";
  }
  function pluginStatus(p3) {
    if (typeof p3 === "string") p3 = plugins2[p3];
    const phase = pluginPhase(p3);
    if (!p3) return { phase, reason: "missing", detail: null };
    if (phase === "failed") return { phase, reason: p3.startFailedAsync ? "startRejected" : "startThrew", detail: String(p3.startError?.message ?? p3.startError ?? "") };
    if (phase === "tripped") return { phase, reason: "tooManyErrors", detail: null };
    if (phase === "idle") return { phase, reason: isPluginEnabled2(p3.name) && diag.disablePlugins.includes(p3.name) ? "debugDisabled" : "off", detail: null };
    if (phase !== "blocked") return { phase, reason: phase, detail: null };
    const walk = (q4, seen2) => {
      for (const d3 of q4.dependencies || []) {
        const dep = plugins2[d3];
        if (!dep) return { reason: "depMissing", detail: d3 };
        if (seen2.has(d3)) return { reason: "depCycle", detail: d3 };
        if (dep.started && !dep.suspended) {
          const r4 = walk(dep, /* @__PURE__ */ new Set([...seen2, q4.name]));
          if (r4) return r4;
          continue;
        }
        if (diag.disablePlugins.includes(d3)) return { reason: "depDisabled", detail: d3 };
        const ph = pluginPhase(dep);
        if (ph === "waiting") return { reason: "depWaiting", detail: d3 };
        if (ph === "reloadToEnable") return { reason: "depReload", detail: d3 };
        if (ph === "safeMode") return { reason: "depSafeMode", detail: d3 };
        if (ph === "blocked") return walk(dep, /* @__PURE__ */ new Set([...seen2, q4.name])) || { reason: "depStopped", detail: d3 };
        return { reason: "depStopped", detail: d3 };
      }
      return null;
    };
    const r3 = (p3.started && p3.suspended ? { reason: "depStopped", detail: (p3.dependencies || []).find((d3) => plugins2[d3]?.tripped || plugins2[d3]?.suspended) ?? null } : null) || walk(p3, /* @__PURE__ */ new Set()) || { reason: "depStopped", detail: null };
    return { phase, ...r3 };
  }
  var canRestartPlugin = (p3) => {
    const s3 = pluginStatus(p3);
    return s3.phase === "tripped" || s3.phase === "failed" || s3.phase === "blocked" && s3.reason === "depStopped";
  };
  var phasesOf = (names) => new Map([...names].filter((n2) => plugins2[n2]).map((n2) => [n2, pluginPhase(n2)]));
  var diffPhases = (before) => [...before].map(([name, from]) => ({ name, from, to: pluginPhase(name) })).filter((c3) => c3.from !== c3.to);
  function phaseChanged(changes) {
    if (!changes.length) return;
    try {
      dispatch(Events.PLUGIN_PHASE, { changes });
    } catch (e3) {
      logger38.error("阶段通知出错", e3);
    }
  }
  var reconciling = false;
  var reconcileAgain = null;
  var settled = [];
  function afterReconcile(fn2) {
    if (reconciling) settled.push(fn2);
    else fn2();
  }
  function reconcile(names) {
    const set = names ? withRelated(names) : new Set(Object.keys(plugins2));
    if (reconciling) {
      for (const n2 of set) (reconcileAgain ??= /* @__PURE__ */ new Set()).add(n2);
      return [];
    }
    reconciling = true;
    const failed2 = [];
    const before = phasesOf(set);
    try {
      let todo = set;
      while (todo) {
        reconcileAgain = null;
        const list2 = [...todo].map((n2) => plugins2[n2]).filter(Boolean);
        const toStop = list2.filter((p3) => p3.started && (p3.suspended || !shouldRun(p3)));
        toStop.sort((a3, b3) => allDependencies(b3).size - allDependencies(a3).size);
        for (const p3 of toStop) stopPlugin2(p3);
        list2.sort((a3, b3) => allDependencies(a3).size - allDependencies(b3).size);
        for (const p3 of list2) {
          if (p3.started || p3.startError || !shouldRun(p3) || !depsRunning(p3)) continue;
          if (!startPlugin2(p3)) failed2.push(p3);
        }
        if (reconcileAgain) {
          for (const n2 of reconcileAgain) if (!before.has(n2) && plugins2[n2]) before.set(n2, pluginPhase(n2));
        }
        todo = reconcileAgain;
      }
    } finally {
      reconciling = false;
      reconcileAgain = null;
    }
    phaseChanged(diffPhases(before));
    try {
      refreshReload();
    } catch (e3) {
      logger38.error("重算要刷新的插件出错", e3);
    }
    while (settled.length && !reconciling) {
      try {
        settled.shift()();
      } catch (e3) {
        logger38.error("收敛后续步骤出错", e3);
      }
    }
    return failed2;
  }
  function retryPlugins(names) {
    for (const n2 of names) if (plugins2[n2]?.startError) plugins2[n2].startError = null;
    reconcile(names);
    return names.filter((n2) => plugins2[n2] && isPluginEnabled2(n2) && !plugins2[n2].started);
  }
  var affectedBy = (name) => {
    const p3 = plugins2[name];
    if (!p3) return [];
    const out = /* @__PURE__ */ new Set([name, ...allDependencies(p3)]);
    for (const q4 of Object.values(plugins2)) if (allDependencies(q4).has(name)) out.add(q4.name);
    return [...out];
  };
  SettingsStore.addPrefixChangeListener("plugins.", (_3, path) => {
    const parts = path.split(".");
    if (parts.length < 3 || !plugins2[parts[1]]) return;
    if (parts[2] !== "enabled") {
      if (parts.length === 3 && restartKeys(plugins2[parts[1]]).includes(parts[2])) refreshReload();
      return;
    }
    if (parts.length !== 3) return;
    const p3 = plugins2[parts[1]];
    if (!isPluginEnabled2(p3.name) && (p3.startError || p3.tripped)) clearFailure(p3);
    reconcile(affectedBy(parts[1]));
  });
  function clearFailure(p3) {
    p3.startError = null;
    if (p3.tripped) {
      p3.tripped = false;
      resetBreaker(p3.name);
    }
  }
  function setIntent(p3, on2) {
    clearFailure(p3);
    if (intentOn(p3.name) === on2) {
      reconcile(affectedBy(p3.name));
      return;
    }
    Settings.plugins[p3.name].enabled = on2;
  }
  function startPluginApi(p3) {
    if (typeof p3 === "string") p3 = plugins2[p3];
    if (!p3) return false;
    const was = isPluginEnabled2(p3.name);
    setIntent(p3, true);
    if (!was && isPluginEnabled2(p3.name)) dispatch(Events.PLUGIN_TOGGLE, { name: p3.name, enabled: true });
    return !!p3.started;
  }
  function stopPluginApi(p3) {
    if (typeof p3 === "string") p3 = plugins2[p3];
    if (!p3 || p3.required) return false;
    const was = isPluginEnabled2(p3.name);
    setIntent(p3, false);
    if (was && !isPluginEnabled2(p3.name)) dispatch(Events.PLUGIN_TOGGLE, { name: p3.name, enabled: false });
    return !p3.started;
  }
  var settle4 = (name) => new Promise((resolve) => afterReconcile(() => {
    const p3 = plugins2[name];
    const pending3 = p3?.startPromise ? p3.startSettled : null;
    (pending3 || Promise.resolve()).then(() => new Promise((r3) => setTimeout(r3, 0))).then(() => afterReconcile(() => resolve(pluginPhase(name))));
  }));
  function startPluginAsync(p3) {
    const name = typeof p3 === "string" ? p3 : p3?.name;
    startPluginApi(name);
    return settle4(name);
  }
  function stopPluginAsync(p3) {
    const name = typeof p3 === "string" ? p3 : p3?.name;
    stopPluginApi(name);
    return settle4(name);
  }
  function setPluginEnabled2(name, on2) {
    const p3 = plugins2[name];
    if (!p3 || p3.required) return false;
    on2 = !!on2;
    const was = isPluginEnabled2(name);
    const before = new Set(pendingReload);
    setIntent(p3, on2);
    if (was !== isPluginEnabled2(name)) dispatch(Events.PLUGIN_TOGGLE, { name, enabled: isPluginEnabled2(name) });
    return pendingReload.has(name) || [...pendingReload].some((n2) => !before.has(n2));
  }
  function restartPlugin(name) {
    const p3 = plugins2[name];
    if (!p3) return false;
    for (const n2 of [name, ...allDependencies(p3)]) if (plugins2[n2]) clearFailure(plugins2[n2]);
    reconcile(affectedBy(name));
    dispatch(Events.PLUGIN_TOGGLE, { name, enabled: isPluginEnabled2(name) });
    return !!p3.started;
  }
  function togglePlugin(name, enabled) {
    if (typeof enabled === "boolean") return setPluginEnabled2(name, enabled);
    const p3 = plugins2[name];
    if (!p3) return false;
    if (p3.required || isEnabledAsDependency(name)) return false;
    if (p3.tripped && intentOn(name)) {
      clearFailure(p3);
      reconcile(affectedBy(name));
      dispatch(Events.PLUGIN_TOGGLE, { name, enabled: true });
      return false;
    }
    return setPluginEnabled2(name, !intentOn(name));
  }
  function registerPlugin(def) {
    if (!addPlugin(def, { runtime: true })) return false;
    const known2 = Settings.plugins.Settings?.knownPlugins;
    if (known2 && known2[def.name] == null) {
      const now2 = Date.now();
      known2[def.name] = now2 - now2 % DAY_MS;
    }
    reconcile([def.name]);
    return true;
  }
  var STALE_MS = 90 * 24 * 60 * 60 * 1e3;
  var DAY_MS = 24 * 60 * 60 * 1e3;
  function cleanStaleSettings(now2 = Date.now()) {
    const sys4 = Settings.plugins.Settings;
    if (!PlainSettings.plugins.Settings?.pluginsLastSeen || typeof PlainSettings.plugins.Settings.pluginsLastSeen !== "object") sys4.pluginsLastSeen = {};
    const seen2 = sys4.pluginsLastSeen;
    const plain = PlainSettings.plugins.Settings.pluginsLastSeen;
    const present = (name) => !!plugins2[name] || otherSites.has(name);
    const today = now2 - now2 % DAY_MS;
    for (const name of Object.keys(plugins2)) if (!(now2 - (plain[name] || 0) < DAY_MS)) seen2[name] = today;
    const keep = /* @__PURE__ */ new Set([...Object.keys(plugins2), ...otherSites]);
    for (const name of Object.keys(PlainSettings.plugins)) {
      if (present(name)) continue;
      const at = plain[name];
      if (!at) {
        seen2[name] = today;
        keep.add(name);
        continue;
      }
      if (now2 - at < STALE_MS) {
        keep.add(name);
        continue;
      }
      delete Settings.plugins[name];
      delete seen2[name];
      logger38.info(`插件 ${name} 已 ${Math.round((now2 - at) / DAY_MS)} 天没出现,删除它的设置和数据`);
    }
    for (const name of Object.keys(plain)) if (!present(name) && now2 - plain[name] < STALE_MS) keep.add(name);
    return [...keep];
  }
  function recordKnownPlugins() {
    const s3 = Settings.plugins.Settings;
    if (!s3) return;
    if (!PlainSettings.plugins.Settings.knownPlugins || typeof PlainSettings.plugins.Settings.knownPlugins !== "object") s3.knownPlugins = {};
    const known2 = s3.knownPlugins;
    const now2 = Date.now();
    const today = now2 - now2 % DAY_MS;
    for (const name of Object.keys(plugins2)) if (known2[name] == null) known2[name] = today;
  }
  function enforceDependencies() {
    for (const p3 of Object.values(plugins2)) {
      if (!isPluginEnabled2(p3.name)) continue;
      for (const d3 of p3.dependencies || []) if (!plugins2[d3]) logger38.warn(`${p3.name} 依赖的插件 ${d3} 不在当前站点`);
    }
    if (PlainSettings.plugins.Settings && PlainSettings.plugins.Settings.enabled === false) Settings.plugins.Settings.enabled = true;
  }
  function startAllAt(stage) {
    reachedStages.add(stage);
    return reconcile(Object.values(plugins2).filter((p3) => (p3.startAt ?? StartAt2.Init) === stage).map((p3) => p3.name));
  }
  function sensitiveKeys(name) {
    const def = plugins2[name]?.settings?.def;
    return def ? Object.keys(def).filter((k4) => def[k4]?.sensitive) : [];
  }
  function getVisibleSettings(p3) {
    const def = p3?.settings?.def;
    if (!def) return [];
    return Object.entries(def).filter(([, s3]) => s3 && !s3.hidden && s3.type !== OptionType2.CUSTOM);
  }
  function migratePluginSettings(name, ...oldNames) {
    const all = PlainSettings.plugins;
    const cur = all[name];
    if (cur && Object.keys(cur).length) return false;
    for (const old of oldNames) {
      if (old !== name && all[old] && typeof all[old] === "object") {
        Settings.plugins[name] = { ...all[old] };
        delete Settings.plugins[old];
        logger38.info(`已把插件设置 ${old} 迁移到 ${name}`);
        return true;
      }
    }
    return false;
  }
  function migratePluginSetting(pluginName, newKey, oldKey) {
    const s3 = PlainSettings.plugins[pluginName];
    if (!s3 || !(oldKey in s3) || newKey in s3) return false;
    Settings.plugins[pluginName][newKey] = s3[oldKey];
    delete Settings.plugins[pluginName][oldKey];
    return true;
  }

  // .build-deps/UserscriptPP/core/lib/backup.js
  var logger39 = new Logger("Backup", "#93c5fd");
  var BACKUP_FORMAT = "userscript-pp-settings";
  var clone2 = (v3) => parseStored(serialize(v3)) ?? JSON.parse(serialize(v3));
  function exportSettings({ includeSensitive = false } = {}) {
    const settings28 = clone2(PlainSettings);
    if (!includeSensitive) {
      for (const name of Object.keys(settings28.plugins || {})) {
        for (const k4 of sensitiveKeys(name)) if (settings28.plugins[name] && k4 in settings28.plugins[name]) delete settings28.plugins[name][k4];
      }
    }
    return { format: BACKUP_FORMAT, version: VERSION, exportedAt: (/* @__PURE__ */ new Date()).toISOString(), settings: settings28 };
  }
  async function exportSettingsWithData(opts = {}) {
    const out = exportSettings(opts);
    out.data = await exportData(Object.keys(plugins2));
    return out;
  }
  function parseBackup(text) {
    let obj;
    try {
      obj = typeof text === "string" ? JSON.parse(text) : text;
    } catch {
      throw new Error("This file is not valid JSON.");
    }
    const settings28 = obj && obj.format === BACKUP_FORMAT ? obj.settings : obj;
    const data = parseStored(settings28);
    if (!data) throw new Error("No Userscript++ settings found in this file.");
    const names = Object.keys(data.plugins);
    const s3 = data.plugins.Settings || {};
    const parts = s3.sites && typeof s3.sites === "object" ? Object.values(s3.sites) : [];
    const themes = parts.reduce((n2, p3) => n2 + (Array.isArray(p3?.themes) ? p3.themes.length : 0), Array.isArray(s3.themes) ? s3.themes.length : 0);
    const pluginData = obj && obj.format === BACKUP_FORMAT && obj.data && typeof obj.data === "object" ? obj.data : null;
    return {
      settings: data,
      data: pluginData,
      summary: {
        dataPlugins: pluginData ? Object.keys(pluginData).length : 0,
        plugins: names.length,
        enabled: names.filter((n2) => data.plugins[n2]?.enabled === true).length,
        themes,
        sites: parts.length,
        quickCss: parts.some((p3) => typeof p3?.customCSS === "string" && p3.customCSS.length > 0) || typeof s3.customCSS === "string" && s3.customCSS.length > 0,
        version: obj?.version ?? null,
        exportedAt: obj?.exportedAt ?? null
      }
    };
  }
  function checkValue(def, check4, v3) {
    if (!def) return null;
    const t3 = def.type;
    if (t3 === OptionType2.BOOLEAN && typeof v3 !== "boolean") return "expected true or false";
    if ((t3 === OptionType2.NUMBER || t3 === OptionType2.SLIDER) && !(typeof v3 === "number" && Number.isFinite(v3))) return "expected a number";
    if (t3 === OptionType2.SLIDER && (v3 < def.min || v3 > def.max)) return `expected ${def.min}–${def.max}`;
    if (t3 === OptionType2.BIGINT && typeof v3 !== "bigint") return "expected an integer";
    if (t3 === OptionType2.STRING && typeof v3 !== "string") return "expected text";
    if (t3 === OptionType2.SELECT && !(def.options || []).some((o3) => o3.value === v3)) return "not one of the options";
    if (typeof check4?.isValid === "function") {
      let r3;
      try {
        r3 = check4.isValid(v3);
      } catch (e3) {
        return e3?.message || "invalid value";
      }
      if (r3 === false) return "invalid value";
      if (typeof r3 === "string") return r3;
    }
    return null;
  }
  function sanitizeImport(data) {
    const invalid = [];
    for (const [name, conf] of Object.entries(data?.plugins || {})) {
      if (!conf || typeof conf !== "object" || Array.isArray(conf)) {
        delete data.plugins[name];
        invalid.push({ plugin: name, key: "*", reason: "not an object" });
        continue;
      }
      const p3 = plugins2[name];
      if (!p3) continue;
      if ("enabled" in conf && typeof conf.enabled !== "boolean") {
        delete conf.enabled;
        invalid.push({ plugin: name, key: "enabled", reason: "expected true or false" });
      }
      const def = p3.settings?.def || {};
      const checks = p3.settings?.checks || {};
      for (const key of Object.keys(conf)) {
        if (key === "enabled" || !(key in def)) continue;
        const why = checkValue(def[key], checks[key], conf[key]);
        if (why) {
          delete conf[key];
          invalid.push({ plugin: name, key, reason: why });
        }
      }
    }
    return invalid;
  }
  function previewImport(settings28) {
    const data = clone2(settings28);
    const invalid = sanitizeImport(data);
    const turnOn = [], turnOff = [];
    let changed = 0;
    for (const [name, p3] of Object.entries(plugins2)) {
      if (p3.required || p3.hidden) continue;
      const inc = data.plugins?.[name];
      const next = typeof inc?.enabled === "boolean" ? inc.enabled : !!p3.enabledByDefault;
      const now2 = isPluginEnabled2(name);
      if (next !== now2) (next ? turnOn : turnOff).push(name);
      for (const key of Object.keys(p3.settings?.def || {})) {
        if (inc && key in inc && serialize(inc[key]) !== serialize(PlainSettings.plugins[name]?.[key])) changed++;
      }
    }
    return { turnOn, turnOff, changed, invalid };
  }
  var UNDO_KEY = "UserscriptPPImportUndo";
  var UNDO_MS = 7 * 24 * 60 * 60 * 1e3;
  var undoCache;
  async function readUndo() {
    if (undoCache !== void 0) return undoCache;
    let v3 = null;
    try {
      v3 = GM2.get ? await GM2.get(UNDO_KEY) : null;
    } catch {
      v3 = null;
    }
    if (typeof v3 === "string") {
      try {
        v3 = JSON.parse(v3);
      } catch {
        v3 = null;
      }
    }
    undoCache = v3 && typeof v3 === "object" && Date.now() - (v3.at || 0) < UNDO_MS ? v3 : null;
    return undoCache;
  }
  async function writeUndo(v3) {
    undoCache = v3;
    try {
      if (!GM2.set) return;
      const r3 = v3 ? GM2.set(UNDO_KEY, JSON.stringify(v3)) : GM2.del ? GM2.del(UNDO_KEY) : GM2.set(UNDO_KEY, "");
      if (r3 && typeof r3.then === "function") await r3;
    } catch (e3) {
      logger39.warn("保存导入前的设置失败", e3);
    }
  }
  var canUndoImport = () => !!undoCache;
  async function lastImport() {
    const u3 = await readUndo();
    return u3 ? { at: u3.at } : null;
  }
  async function apply3(data, pluginData) {
    const before = Object.fromEntries(Object.keys(plugins2).map((n2) => [n2, isPluginEnabled2(n2)]));
    const reloadBefore = new Set(pendingReload);
    for (const name of Object.keys(plugins2)) data.plugins[name] ??= {};
    replaceAll(data);
    for (const [name, was] of Object.entries(before)) {
      const now2 = isPluginEnabled2(name);
      if (was !== now2) dispatch(Events.PLUGIN_TOGGLE, { name, enabled: now2 });
    }
    try {
      reconcile();
    } catch (e3) {
      logger39.error("导入后启停插件失败", e3);
    }
    try {
      checkReload();
    } catch (e3) {
      logger39.error("重算要刷新的插件出错", e3);
    }
    const reload = [...pendingReload].some((n2) => !reloadBefore.has(n2));
    await saveNow({ flushBackup: true });
    if (pluginData) {
      try {
        await importData(pluginData);
      } catch (e3) {
        logger39.error("导入插件数据失败", e3);
      }
    }
    return reload;
  }
  var lastInvalid = [];
  var lastImportInvalid = () => lastInvalid.slice();
  async function importSettings(settings28, { data: pluginData } = {}) {
    const data = clone2(settings28);
    data.plugins ??= {};
    lastInvalid = sanitizeImport(data);
    if (lastInvalid.length) logger39.warn(`导入时丢掉了 ${lastInvalid.length} 个不合法的设置项`, lastInvalid);
    for (const name of Object.keys(PlainSettings.plugins)) {
      for (const k4 of sensitiveKeys(name)) {
        const cur = PlainSettings.plugins[name]?.[k4];
        const inc = data.plugins[name]?.[k4];
        if ((inc == null || inc === "") && cur != null && cur !== "") (data.plugins[name] ??= {})[k4] = cur;
      }
    }
    let prevData = null;
    if (pluginData) {
      try {
        prevData = await exportData(Object.keys(pluginData));
      } catch {
        prevData = null;
      }
    }
    await writeUndo({ at: Date.now(), settings: serialize(PlainSettings), data: prevData });
    return apply3(data, pluginData);
  }
  async function undoImport() {
    const u3 = await readUndo();
    if (!u3) return null;
    const data = parseStored(u3.settings);
    if (!data) {
      await writeUndo(null);
      return null;
    }
    const reload = await apply3(data, u3.data || null);
    await writeUndo(null);
    lastInvalid = [];
    return reload;
  }
  function downloadJson(obj, filename) {
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a3 = document.createElement("a");
    a3.href = url;
    a3.download = filename;
    a3.style.display = "none";
    (document.body || document.documentElement).appendChild(a3);
    a3.click();
    setTimeout(() => {
      a3.remove();
      URL.revokeObjectURL(url);
    }, 1e3);
  }
  var backupFilename = () => `userscript-pp-settings-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`;
  function pickJsonFile() {
    return new Promise((resolve) => {
      const input = document.createElement("input");
      input.type = "file";
      input.accept = "application/json,.json";
      input.style.display = "none";
      input.onchange = () => {
        const f3 = input.files?.[0];
        input.remove();
        if (!f3) return resolve(null);
        f3.text().then(resolve, () => resolve(null));
      };
      (document.body || document.documentElement).appendChild(input);
      input.click();
    });
  }

  // .build-deps/UserscriptPP/core/lib/themes.js
  var CONNECT2 = allowedHosts();
  var logger40 = new Logger("Themes", "#fcd34d");
  var cssCache = /* @__PURE__ */ new Map();
  var applied = /* @__PURE__ */ new Set();
  var CACHE_KEY = "UserscriptPPThemeCache";
  var REFRESH_MS = 24 * 60 * 60 * 1e3;
  var diskCache = null;
  function readDisk() {
    if (diskCache) return diskCache;
    diskCache = {};
    try {
      const v3 = GM2.get ? GM2.get(CACHE_KEY) : null;
      if (v3 && typeof v3 === "object" && typeof v3.then !== "function") diskCache = { ...v3 };
      else if (typeof v3 === "string") diskCache = JSON.parse(v3) || {};
    } catch {
      diskCache = {};
    }
    return diskCache;
  }
  function writeDisk() {
    try {
      const r3 = GM2.set?.(CACHE_KEY, diskCache || {});
      r3?.catch?.(() => {
      });
    } catch (e3) {
      logger40.debug("写入主题缓存失败", e3);
    }
  }
  function cacheCss(url, css9) {
    cssCache.set(url, css9);
    readDisk()[url] = { css: css9, at: Date.now() };
    writeDisk();
  }
  function dropCache(url) {
    cssCache.delete(url);
    if (readDisk()[url]) {
      delete diskCache[url];
      writeDisk();
    }
  }
  var SITES_PATH = "plugins.Settings.sites";
  var EMPTY2 = Object.freeze({});
  function readPartition(key = siteKey()) {
    const p3 = raw().sites?.[key];
    return p3 && typeof p3 === "object" ? p3 : EMPTY2;
  }
  function writePartition(key = siteKey()) {
    const r3 = raw();
    if (!r3.sites || typeof r3.sites !== "object" || Array.isArray(r3.sites)) S2().sites = {};
    if (!r3.sites[key] || typeof r3.sites[key] !== "object") S2().sites[key] = {};
    return S2().sites[key];
  }
  var themesOf = (part) => Array.isArray(part?.themes) ? part.themes : [];
  var listeners8 = /* @__PURE__ */ new Set();
  var emit4 = () => {
    for (const l3 of [...listeners8]) {
      try {
        l3();
      } catch {
      }
    }
  };
  var subscribeThemes = (fn2) => {
    listeners8.add(fn2);
    return () => listeners8.delete(fn2);
  };
  var S2 = () => Settings.plugins.Settings;
  var raw = () => PlainSettings.plugins.Settings ??= {};
  var styleName = (id) => `theme:${id}`;
  function themesList() {
    return themesOf(readPartition());
  }
  var getThemes = () => themesList().map((t3) => ({ ...t3 }));
  function foreignAllSiteThemes() {
    const key = siteKey(), out = [];
    for (const [k4, part] of Object.entries(raw().sites || {})) if (k4 !== key) {
      for (const t3 of themesOf(part)) if (t3?.allSites) out.push(t3);
    }
    return out;
  }
  var isThemesEnabled = () => raw().themesEnabled !== false;
  var isOnlineThemesEnabled = () => raw().onlineThemesEnabled !== false;
  function saveThemes(list2) {
    writePartition().themes = list2.map((t3) => ({ ...t3 }));
    emit4();
  }
  function parseThemeMeta(css9) {
    const meta = {};
    const m3 = /\/\*\*([\s\S]*?)\*\//.exec(css9);
    if (m3) {
      for (const line of m3[1].split(/\r?\n/)) {
        const mm = /@(name|author|description)\s+(.+)$/.exec(line.replace(/^\s*\*?\s*/, ""));
        if (mm) meta[mm[1]] = mm[2].trim();
      }
    }
    return meta;
  }
  function nameFromUrl(url) {
    try {
      const file = decodeURIComponent(new URL(url).pathname.split("/").pop() || "");
      return file.replace(/\.css$/i, "").replace(/[-_]+/g, " ").trim() || url;
    } catch {
      return url;
    }
  }
  function validateThemeUrl(url) {
    let u3;
    try {
      u3 = new URL(String(url).trim());
    } catch {
      return "Enter a valid URL.";
    }
    if (u3.protocol !== "https:") return "Enter a valid URL.";
    if (!/\.css$/i.test(u3.pathname)) return "URL must point to a .css file.";
    return null;
  }
  async function fetchCss2(url) {
    let res;
    try {
      res = await fetchExternal(url, { timeout: 3e4 });
    } catch (e3) {
      const host2 = (() => {
        try {
          return new URL(url).hostname;
        } catch {
          return "";
        }
      })();
      const allowed2 = hostAllowed(host2);
      if (host2 && !allowed2) throw new Error(`Failed to fetch theme: ${host2} is not in this script's allowed hosts (${CONNECT2.join(", ")}). Host the CSS there, or ask the script's developer to add the host.`);
      throw new Error(`Failed to fetch theme (${e3?.message || "network error"}).`);
    }
    if (!res.ok) throw new Error(`Failed to fetch theme (${res.status}).`);
    const css9 = await res.text();
    if (!css9.trim()) throw new Error("Theme file is empty.");
    return css9;
  }
  function applyTheme(t3) {
    const name = styleName(t3.url);
    if (!isThemesEnabled() || !t3.enabled) {
      disableStyle(name);
      return;
    }
    applied.add(t3.url);
    if (t3.local) {
      registerStyle2(name, t3.css || "");
      return;
    }
    if (!isOnlineThemesEnabled()) {
      disableStyle(name);
      return;
    }
    const mem2 = cssCache.get(t3.url);
    if (mem2 != null) {
      registerStyle2(name, mem2);
      return;
    }
    const disk = readDisk()[t3.url];
    if (disk && typeof disk.css === "string") {
      cssCache.set(t3.url, disk.css);
      registerStyle2(name, disk.css);
      if (Date.now() - (disk.at || 0) < REFRESH_MS) return;
    }
    fetchCss2(t3.url).then((css9) => {
      cacheCss(t3.url, css9);
      const cur = [...themesList(), ...foreignAllSiteThemes()].find((x4) => x4.url === t3.url);
      if (!cur || !cur.enabled || !isThemesEnabled() || !isOnlineThemesEnabled()) return;
      registerStyle2(name, css9);
    }).catch((e3) => logger40.warn(`加载在线主题失败${disk ? "(继续使用缓存)" : ""}:${t3.url}`, e3.message));
  }
  function applyAllThemes() {
    const list2 = [...themesList(), ...foreignAllSiteThemes()];
    const ids = new Set(list2.map((t3) => t3.url));
    for (const id of [...applied]) if (!ids.has(id)) {
      unregisterStyle(styleName(id));
      applied.delete(id);
    }
    for (const t3 of list2) applyTheme(t3);
  }
  async function addTheme(url) {
    url = String(url || "").trim();
    const err = validateThemeUrl(url);
    if (err) throw new Error(err);
    if (themesList().some((t3) => t3.url === url)) throw new Error("This theme is already added.");
    const css9 = await fetchCss2(url);
    cacheCss(url, css9);
    const meta = parseThemeMeta(css9);
    const theme = { url, name: meta.name || nameFromUrl(url), author: meta.author || "", description: meta.description || "", enabled: false };
    if (themesList().some((t3) => t3.url === url)) throw new Error("This theme is already added.");
    saveThemes([...themesList(), theme]);
    return { ...theme };
  }
  var randomId = () => "local-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
  function addLocalTheme(name, css9) {
    const meta = parseThemeMeta(css9 || "");
    const theme = {
      url: randomId(),
      name: String(name || "").trim() || meta.name || "Untitled",
      author: meta.author || "Local",
      description: meta.description || "",
      enabled: false,
      local: true,
      css: String(css9 || "")
    };
    saveThemes([...themesList(), theme]);
    return { ...theme };
  }
  function updateLocalTheme(id, { name, css: css9 } = {}) {
    const list2 = themesList().map((t4) => ({ ...t4 }));
    const t3 = list2.find((x4) => x4.url === id && x4.local);
    if (!t3) return false;
    if (name != null) t3.name = String(name);
    if (css9 != null) {
      t3.css = String(css9);
      const meta = parseThemeMeta(t3.css);
      if (meta.description != null) t3.description = meta.description;
      if (meta.author) t3.author = meta.author;
    }
    saveThemes(list2);
    applyTheme(t3);
    return true;
  }
  function removeTheme2(id) {
    const list2 = themesList();
    if (!list2.some((t3) => t3.url === id)) return false;
    unregisterStyle(styleName(id));
    applied.delete(id);
    dropCache(id);
    saveThemes(list2.filter((t3) => t3.url !== id));
    return true;
  }
  function setEnabled(id, enabled) {
    const list2 = themesList().map((t4) => ({ ...t4 }));
    const t3 = list2.find((x4) => x4.url === id);
    if (!t3) return false;
    t3.enabled = enabled;
    saveThemes(list2);
    if (enabled) applyTheme(t3);
    else disableStyle(styleName(id));
    return true;
  }
  var enableTheme = (id) => setEnabled(id, true);
  var disableTheme = (id) => setEnabled(id, false);
  function setThemeAllSites(id, allSites) {
    const list2 = themesList().map((t4) => ({ ...t4 }));
    const t3 = list2.find((x4) => x4.url === id);
    if (!t3) return false;
    if (allSites) t3.allSites = true;
    else delete t3.allSites;
    saveThemes(list2);
    applyTheme(t3);
    return true;
  }
  function setThemesEnabled(b3) {
    S2().themesEnabled = !!b3;
    if (b3) applyAllThemes();
    else for (const t3 of [...themesList(), ...foreignAllSiteThemes()]) disableStyle(styleName(t3.url));
    emit4();
  }
  function setOnlineThemesEnabled(b3) {
    S2().onlineThemesEnabled = !!b3;
    for (const t3 of [...themesList(), ...foreignAllSiteThemes()]) if (!t3.local) {
      if (b3) applyTheme(t3);
      else disableStyle(styleName(t3.url));
    }
    emit4();
  }
  var QUICK_CSS = "quick-css";
  function getQuickCss() {
    const p3 = readPartition();
    return { css: p3.customCSS || "", enabled: p3.customCSSEnabled !== false };
  }
  function setQuickCss({ css: css9, enabled } = {}) {
    const st = writePartition();
    if (css9 != null) st.customCSS = String(css9);
    if (enabled != null) st.customCSSEnabled = !!enabled;
  }
  function applyQuickCss() {
    const { css: css9, enabled } = getQuickCss();
    if (enabled && css9) registerStyle2(QUICK_CSS, css9);
    else disableStyle(QUICK_CSS);
  }

  // .build-deps/UserscriptPP/core/lib/menu.js
  var logger41 = new Logger("Menu", "#fcd34d");
  var registered = /* @__PURE__ */ new Map();
  function sync4() {
    if (!GM2.menu) return;
    const items2 = getSlotItems("menuCommand");
    const ids = new Set(items2.map((d3) => d3.id));
    for (const [id, r3] of registered) {
      if (ids.has(id)) continue;
      try {
        GM2.unmenu?.(r3.handle);
      } catch {
      }
      registered.delete(id);
    }
    for (const d3 of items2) {
      const label = String(d3.label ?? d3.id);
      const r3 = registered.get(d3.id);
      if (r3 && r3.label === label) {
        r3.def = d3;
        continue;
      }
      if (r3) {
        try {
          GM2.unmenu?.(r3.handle);
        } catch {
        }
      }
      const entry2 = { label, def: d3, handle: null };
      try {
        entry2.handle = GM2.menu(label, () => {
          try {
            (entry2.def.onSelect || entry2.def.onClick)?.({});
          } catch (e3) {
            logger41.error(`菜单命令 ${label} 出错`, e3);
          }
        });
      } catch (e3) {
        logger41.debug("注册菜单命令失败", e3);
      }
      registered.set(d3.id, entry2);
    }
  }
  var installed7 = false;
  function installMenuCommands() {
    if (installed7) return;
    installed7 = true;
    onSlotChange("menuCommand", sync4);
    sync4();
  }

  // .build-deps/UserscriptPP/core/lib/fiber.js
  function getFiber(el) {
    if (!el) return null;
    for (const k4 of Object.keys(el)) {
      if (k4.startsWith("__reactFiber$") || k4.startsWith("__reactInternalInstance$")) return el[k4];
    }
    return null;
  }
  function getProps(el) {
    if (!el) return null;
    for (const k4 of Object.keys(el)) if (k4.startsWith("__reactProps$")) return el[k4];
    return null;
  }
  function walkFiberUp(fiber, predicate, max = 200) {
    for (let f3 = fiber, i3 = 0; f3 && i3 < max; f3 = f3.return, i3++) {
      try {
        if (predicate(f3)) return f3;
      } catch {
      }
    }
    return null;
  }
  function findFiberProps(el, key, max = 200) {
    const f3 = walkFiberUp(getFiber(el), (f4) => f4.memoizedProps && key in f4.memoizedProps, max);
    return f3 ? f3.memoizedProps : null;
  }

  // .build-deps/UserscriptPP/core/ui/components.js
  var components_exports = {};
  __export(components_exports, {
    Button: () => Button,
    CodeEditor: () => CodeEditor,
    Fragment: () => Fragment,
    IconButton: () => IconButton,
    Input: () => Input,
    Row: () => Row,
    Select: () => Select,
    Switch: () => Switch,
    Textarea: () => Textarea,
    Tooltip: () => Tooltip
  });

  // .build-deps/UserscriptPP/core/ui/highlight.js
  var esc = (s3) => s3.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  var span = (k4, t3) => `<span class="uspp-bloom-hl-${k4}">${esc(t3)}</span>`;
  var TOKEN = /\/\*[\s\S]*?(?:\*\/|$)|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?|@[\w-]+|#[\da-fA-F]{3,8}\b|-?(?:\d+\.?\d*|\.\d+)(?:%|[a-zA-Z]+)?|!important\b|--[\w-]+|[\w-]+|[{}:;,()]/g;
  function highlightCss(css9) {
    let out = "", last3 = 0, depth = 0, afterColon = false, inParen = 0;
    const src = String(css9 ?? "");
    for (const m3 of src.matchAll(TOKEN)) {
      const t3 = m3[0], i3 = m3.index;
      if (i3 > last3) out += esc(src.slice(last3, i3));
      last3 = i3 + t3.length;
      const c3 = t3[0];
      if (t3.startsWith("/*")) out += span("comment", t3);
      else if (c3 === '"' || c3 === "'") out += span("string", t3);
      else if (c3 === "@") out += span("at", t3);
      else if (t3 === "{") {
        depth++;
        afterColon = false;
        out += span("punct", t3);
      } else if (t3 === "}") {
        depth = Math.max(0, depth - 1);
        afterColon = false;
        out += span("punct", t3);
      } else if (t3 === ";") {
        afterColon = false;
        out += span("punct", t3);
      } else if (t3 === ":") {
        if (depth > 0 && !inParen) afterColon = true;
        out += span("punct", t3);
      } else if (t3 === "(") {
        inParen++;
        out += span("punct", t3);
      } else if (t3 === ")") {
        inParen = Math.max(0, inParen - 1);
        out += span("punct", t3);
      } else if (t3 === ",") out += span("punct", t3);
      else if (c3 === "#" && afterColon) out += span("color", t3);
      else if (t3 === "!important") out += span("important", t3);
      else if (/^-?[\d.]/.test(t3)) out += span(afterColon || depth === 0 ? "number" : "selector", t3);
      else if (t3.startsWith("--")) out += span(afterColon ? "value" : "variable", t3);
      else if (depth > 0 && !afterColon) out += span(inParen ? "value" : "property", t3);
      else if (afterColon) out += span(src[last3] === "(" ? "function" : "value", t3);
      else out += span("selector", t3);
    }
    if (last3 < src.length) out += esc(src.slice(last3));
    return out;
  }

  // .build-deps/UserscriptPP/core/ui/components.js
  function withFallback(nativeRender, fallbackRender, label) {
    return (props) => {
      const fb = fallbackRender(props);
      let g5 = null;
      try {
        g5 = nativeRender(props);
      } catch {
        g5 = null;
      }
      if (!g5) return fb;
      return h(ErrorBoundary, { fallback: fb, label }, g5);
    };
  }
  var Button = withFallback(
    ({ variant = "outline", size = "md", onClick: onClick5, disabled, children, title, className, type = "button" }) => {
      const B4 = siteComponent("Button");
      if (!B4) return null;
      const v3 = variant === "danger" ? "danger" : variant;
      return h(B4, { variant: v3, size, shape: "pill", onClick: onClick5, disabled, title, className, type }, children);
    },
    ({ variant = "outline", size, onClick: onClick5, disabled, children, title, className, type = "button" }) => h("button", {
      type,
      onClick: onClick5,
      disabled,
      title,
      className: classes2("uspp-bloom-btn", variant === "primary" && "uspp-bloom-btn-primary", variant === "danger" && "uspp-bloom-btn-danger", variant === "ghost" && "uspp-bloom-btn-ghost", size === "sm" && "uspp-bloom-btn-sm", className)
    }, children),
    "Button"
  );
  function IconButton({ icon: Icon, label, onClick: onClick5, active: active5, disabled, className, size = 4 }) {
    return h("button", {
      type: "button",
      "aria-label": label,
      title: label,
      onClick: onClick5,
      disabled,
      className: classes2("uspp-bloom-btn", "uspp-bloom-btn-icon", active5 && "uspp-bloom-active", className)
    }, h(Icon, { size }));
  }
  var Switch = withFallback(
    ({ checked, onChange, disabled, label }) => {
      const S3 = siteComponent("Switch");
      if (!S3) return null;
      return h(S3, { checked: !!checked, onCheckedChange: (v3) => onChange?.(!!v3), disabled: !!disabled, "aria-label": label });
    },
    ({ checked, onChange, disabled, label }) => h("button", {
      type: "button",
      role: "switch",
      "aria-checked": !!checked,
      "aria-label": label,
      "data-checked": String(!!checked),
      className: "uspp-bloom-switch",
      disabled: !!disabled,
      onClick: () => onChange?.(!checked)
    }),
    "Switch"
  );
  var Select = withFallback(
    ({ value, options, onChange, label }) => {
      const [S3, SelectTrigger, SelectValue, SelectContent, SelectItem] = ["Select", "SelectTrigger", "SelectValue", "SelectContent", "SelectItem"].map(siteComponent);
      if (!S3 || !SelectTrigger || !SelectValue || !SelectContent || !SelectItem) return null;
      const idx = options.findIndex((o3) => Object.is(o3.value, value));
      return h(
        S3,
        { value: idx >= 0 ? String(idx) : void 0, onValueChange: (v3) => onChange?.(options[+v3]?.value) },
        h(SelectTrigger, { "aria-label": label, style: { minWidth: 140 } }, h(SelectValue, null)),
        h(SelectContent, null, options.map((o3, i3) => h(SelectItem, { key: i3, value: String(i3) }, o3.label)))
      );
    },
    ({ value, options, onChange, label }) => {
      const idx = options.findIndex((o3) => Object.is(o3.value, value));
      return h(
        "select",
        { className: "uspp-bloom-select", "aria-label": label, value: idx >= 0 ? String(idx) : "", onChange: (e3) => onChange?.(options[+e3.target.value]?.value) },
        idx < 0 && h("option", { value: "" }, ""),
        options.map((o3, i3) => h("option", { key: i3, value: String(i3) }, o3.label))
      );
    },
    "Select"
  );
  function Input(props) {
    const { className, onEnter, ...rest } = props;
    return h("input", {
      ...rest,
      className: classes2("uspp-bloom-input", className),
      onKeyDown: (e3) => {
        if (e3.key === "Enter" && onEnter) {
          e3.preventDefault();
          onEnter(e3);
        }
        rest.onKeyDown?.(e3);
      }
    });
  }
  function CodeEditor({ value, onChange, placeholder, readOnly, minHeight = 240, language }) {
    const pre = useRef(null);
    const sync5 = (t3) => {
      if (pre.current) {
        pre.current.scrollTop = t3.scrollTop;
        pre.current.scrollLeft = t3.scrollLeft;
      }
    };
    const area = h("textarea", {
      className: classes2("uspp-bloom-textarea", language && "uspp-bloom-code-input"),
      value,
      placeholder,
      readOnly: !!readOnly,
      spellCheck: false,
      style: { minHeight },
      "data-language": language || void 0,
      onChange: (e3) => onChange?.(e3.target.value),
      onScroll: (e3) => sync5(e3.target),
      onKeyDown: (e3) => {
        if (e3.key === "Tab" && !readOnly) {
          e3.preventDefault();
          const t3 = e3.target, s3 = t3.selectionStart, en2 = t3.selectionEnd;
          const next = t3.value.slice(0, s3) + "    " + t3.value.slice(en2);
          onChange?.(next);
          requestAnimationFrame(() => {
            t3.selectionStart = t3.selectionEnd = s3 + 4;
          });
        }
      }
    });
    if (language !== "css") return area;
    return h(
      "div",
      { className: classes2("uspp-bloom-code", readOnly && "uspp-bloom-code-readonly") },
      h("pre", { ref: pre, className: "uspp-bloom-code-hl", "aria-hidden": "true", dangerouslySetInnerHTML: { __html: highlightCss(value || "") + "\n" } }),
      area
    );
  }
  var Tooltip = withFallback(
    ({ content, children }) => {
      const [T4, TooltipTrigger, TooltipContent] = ["Tooltip", "TooltipTrigger", "TooltipContent"].map(siteComponent);
      if (!T4 || !TooltipTrigger || !TooltipContent || !content) return null;
      return h(T4, null, h(TooltipTrigger, { asChild: true }, children), h(TooltipContent, null, content));
    },
    ({ content, children }) => h("span", { title: typeof content === "string" ? content : void 0, style: { display: "inline-flex" } }, children),
    "Tooltip"
  );
  function Textarea(props) {
    const { className, rows = 4, ...rest } = props;
    return h("textarea", { ...rest, rows, className: classes2("uspp-bloom-input", "uspp-bloom-textarea-plain", className) });
  }
  function Row({ title, description, children }) {
    return h(
      "div",
      { className: "uspp-bloom-row" },
      h(
        "div",
        { className: "uspp-bloom-row-text" },
        h("div", { className: "uspp-bloom-row-title" }, title),
        description && h("div", { className: "uspp-bloom-muted uspp-bloom-small" }, description)
      ),
      children
    );
  }

  // .build-deps/UserscriptPP/core/ui/kit.js
  var kit_exports = {};
  __export(kit_exports, {
    ColorSettingRow: () => ColorSettingRow,
    ErrorCard: () => ErrorCard,
    Flex: () => Flex,
    Grid: () => Grid,
    InfoHint: () => InfoHint,
    Paragraph: () => Paragraph,
    SectionHeader: () => SectionHeader,
    SelectionActionBar: () => SelectionActionBar,
    SelectionCheckbox: () => SelectionCheckbox,
    Text: () => Text,
    useAsyncAction: () => useAsyncAction,
    useExternalStore: () => useExternalStore,
    useFiltered: () => useFiltered
  });
  var gap = (v3) => typeof v3 === "number" ? `${v3}px` : v3;
  function Flex({ direction = "row", gap: g5 = 8, align, justify, wrap: wrap2, className, style, children, ...rest }) {
    return h("div", {
      ...rest,
      className: classes2("uspp-bloom-flex", className),
      style: { display: "flex", flexDirection: direction, gap: gap(g5), alignItems: align, justifyContent: justify, flexWrap: wrap2 ? "wrap" : void 0, ...style }
    }, children);
  }
  function Grid({ columns = 2, minWidth, gap: g5 = 12, className, style, children, ...rest }) {
    const tpl = minWidth ? `repeat(auto-fill, minmax(${gap(minWidth)}, 1fr))` : typeof columns === "number" ? `repeat(${columns}, minmax(0, 1fr))` : columns;
    return h("div", { ...rest, className: classes2("uspp-bloom-grid", className), style: { display: "grid", gridTemplateColumns: tpl, gap: gap(g5), ...style } }, children);
  }
  var SIZES = { xs: 11, sm: 12, md: 14, lg: 16, xl: 20 };
  var WEIGHTS = { normal: 400, medium: 500, semibold: 600, bold: 700 };
  var COLORS3 = { primary: "var(--uspp-bloom-fg-primary)", secondary: "var(--uspp-bloom-fg-secondary)", tertiary: "var(--uspp-bloom-fg-tertiary)", danger: "var(--uspp-bloom-fg-danger)" };
  function Text({ as = "span", size = "md", weight = "normal", color = "primary", mono, className, style, children, ...rest }) {
    return h(as, {
      ...rest,
      className: classes2("uspp-bloom-text", className),
      style: { fontSize: SIZES[size] ?? size, fontWeight: WEIGHTS[weight] ?? weight, color: COLORS3[color] ?? color, fontFamily: mono ? "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" : void 0, ...style }
    }, children);
  }
  function Paragraph({ size = "sm", color = "secondary", children, ...rest }) {
    return h(Text, { as: "p", size, color, style: { margin: 0, lineHeight: 1.5 }, ...rest }, children);
  }
  function SectionHeader({ title, description, action, className }) {
    return h(
      "div",
      { className: classes2("uspp-bloom-section-header", className) },
      h(
        "div",
        { className: "uspp-bloom-row-text" },
        h(Text, { as: "h3", size: "lg", weight: "semibold", style: { margin: 0 } }, title),
        description && h(Paragraph, null, description)
      ),
      action || null
    );
  }
  function InfoHint({ type = "info", title, children, className }) {
    return h(
      "div",
      { className: classes2("uspp-bloom-hint", className), "data-type": type, role: type === "danger" ? "alert" : "note" },
      title && h("div", { className: "uspp-bloom-hint-title" }, title),
      children && h("div", null, children)
    );
  }
  function ErrorCard({ title = "Something went wrong", error, onRetry, className }) {
    const [open3, setOpen] = useState(false);
    const detail = error == null ? "" : error instanceof Error ? error.stack || String(error) : String(error);
    return h(
      "div",
      { className: classes2("uspp-bloom-hint", "uspp-bloom-error-card", className), "data-type": "danger", role: "alert" },
      h("div", { className: "uspp-bloom-hint-title" }, title),
      error != null && h("div", { className: "uspp-bloom-small" }, error instanceof Error ? error.message : String(error).split("\n")[0]),
      h(
        "div",
        { style: { display: "flex", gap: 8, marginTop: 6 } },
        onRetry && h("button", { type: "button", className: "uspp-bloom-btn uspp-bloom-btn-sm", onClick: onRetry }, "Retry"),
        detail && h("button", { type: "button", className: "uspp-bloom-btn uspp-bloom-btn-sm uspp-bloom-btn-ghost", onClick: () => setOpen(!open3) }, open3 ? "Hide details" : "Details")
      ),
      open3 && h("pre", { className: "uspp-bloom-error-detail" }, detail)
    );
  }
  var HEX = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;
  function ColorSettingRow({ title, description, value, onChange, allowClear = true }) {
    const [text, setText2] = useState(value || "");
    useEffect(() => {
      setText2(value || "");
    }, [value]);
    const commit = (v3) => {
      const t3 = String(v3).trim();
      if (!t3 && allowClear) return onChange?.(null);
      if (HEX.test(t3)) onChange?.(t3.length === 4 ? `#${[...t3.slice(1)].map((c3) => c3 + c3).join("")}`.toLowerCase() : t3.toLowerCase());
      else setText2(value || "");
    };
    return h(
      "div",
      { className: "uspp-bloom-row" },
      h("div", { className: "uspp-bloom-row-text" }, h("div", { className: "uspp-bloom-row-title" }, title), description && h("div", { className: "uspp-bloom-muted uspp-bloom-small" }, description)),
      h(
        "div",
        { style: { display: "flex", alignItems: "center", gap: 8 } },
        h("input", { type: "color", className: "uspp-bloom-color-swatch", "aria-label": title, value: HEX.test(value || "") ? value : "#000000", onChange: (e3) => {
          setText2(e3.target.value);
          onChange?.(e3.target.value);
        } }),
        h("input", { type: "text", className: "uspp-bloom-input", style: { width: 96 }, value: text, placeholder: allowClear ? "default" : "#000000", "aria-label": `${title} hex`, onChange: (e3) => setText2(e3.target.value), onBlur: (e3) => commit(e3.target.value), onKeyDown: (e3) => {
          if (e3.key === "Enter") commit(e3.target.value);
        } })
      )
    );
  }
  function useExternalStore(store) {
    const [, force] = useReducer((x4) => x4 + 1, 0);
    useEffect(() => store.subscribe(() => force()), [store]);
    return store;
  }
  function SelectionCheckbox({ selection, id, label }) {
    useExternalStore(selection);
    return h("input", { type: "checkbox", className: "uspp-bloom-checkbox", "aria-label": label || "Select", checked: selection.has(id), onChange: () => selection.toggle(id), onClick: (e3) => e3.stopPropagation() });
  }
  function SelectionActionBar({ selection, noun = "item", allIds, actions: actions2 = [], onDelete }) {
    useExternalStore(selection);
    const n2 = selection.size;
    if (!n2) return null;
    const list2 = [...actions2, ...onDelete ? [{ label: "Delete", danger: true, onClick: onDelete }] : []];
    return h(
      "div",
      { className: "uspp-bloom-selection-bar", role: "toolbar" },
      h("span", { className: "uspp-bloom-small" }, `${n2} ${noun}${n2 === 1 ? "" : "s"} selected`),
      h(
        "div",
        { style: { display: "flex", gap: 8, marginInlineStart: "auto" } },
        allIds && n2 < allIds.length && h("button", { type: "button", className: "uspp-bloom-btn uspp-bloom-btn-sm uspp-bloom-btn-ghost", onClick: () => selection.setAll(allIds) }, "Select all"),
        h("button", { type: "button", className: "uspp-bloom-btn uspp-bloom-btn-sm uspp-bloom-btn-ghost", onClick: () => selection.clear() }, "Clear"),
        list2.map((a3, i3) => h("button", { key: i3, type: "button", className: classes2("uspp-bloom-btn", "uspp-bloom-btn-sm", a3.danger && "uspp-bloom-btn-danger"), onClick: () => a3.onClick(selection.values()) }, a3.label))
      )
    );
  }
  function useFiltered(list2, search2, getKey = String) {
    return useMemo(() => {
      const words = String(search2 || "").toLowerCase().split(/\s+/).filter(Boolean);
      if (!words.length) return list2;
      return list2.filter((item) => {
        const k4 = String(getKey(item)).toLowerCase();
        return words.every((w4) => k4.includes(w4));
      });
    }, [list2, search2]);
  }
  function useAsyncAction(fn2) {
    const [busy3, setBusy] = useState(false);
    const ref = useRef(false);
    const run = async (...args) => {
      if (ref.current) return;
      ref.current = true;
      setBusy(true);
      try {
        await fn2(...args);
      } finally {
        ref.current = false;
        setBusy(false);
      }
    };
    return [busy3, run];
  }

  // .build-deps/UserscriptPP/core/lib/stores.js
  function createExternalStore() {
    const listeners13 = /* @__PURE__ */ new Set();
    let version2 = 0;
    return {
      subscribe(fn2) {
        listeners13.add(fn2);
        return () => listeners13.delete(fn2);
      },
      emit() {
        version2++;
        for (const fn2 of [...listeners13]) {
          try {
            fn2();
          } catch (e3) {
            console.error(e3);
          }
        }
      },
      getVersion: () => version2
    };
  }
  function createSelectionStore() {
    const base = createExternalStore();
    const set = /* @__PURE__ */ new Set();
    const changed = (fn2) => (...a3) => {
      const before = set.size;
      const r3 = fn2(...a3);
      if (r3 !== false || set.size !== before) base.emit();
      return r3;
    };
    return {
      ...base,
      has: (id) => set.has(id),
      get size() {
        return set.size;
      },
      values: () => [...set],
      add: changed((id) => {
        if (set.has(id)) return false;
        set.add(id);
      }),
      delete: changed((id) => {
        if (!set.has(id)) return false;
        set.delete(id);
      }),
      toggle: changed((id) => {
        if (set.has(id)) set.delete(id);
        else set.add(id);
      }),
      setAll: changed((ids) => {
        set.clear();
        for (const id of ids) set.add(id);
      }),
      clear: changed(() => {
        if (!set.size) return false;
        set.clear();
      })
    };
  }

  // .build-deps/UserscriptPP/core/ui/icons.js
  var icons_exports = {};
  __export(icons_exports, {
    ArchiveIcon: () => ArchiveIcon,
    BellIcon: () => BellIcon,
    CheckIcon: () => CheckIcon,
    ChevronRightIcon: () => ChevronRightIcon,
    ChromiumIcon: () => ChromiumIcon,
    CircleAlertIcon: () => CircleAlertIcon,
    CloseIcon: () => CloseIcon,
    CodeIcon: () => CodeIcon,
    CopyIcon: () => CopyIcon,
    EditIcon: () => EditIcon,
    EyeIcon: () => EyeIcon,
    InfoIcon: () => InfoIcon,
    KeyboardIcon: () => KeyboardIcon,
    LockIcon: () => LockIcon,
    LogoIcon: () => LogoIcon,
    PaletteIcon: () => PaletteIcon,
    PinFillIcon: () => PinFillIcon,
    PinIcon: () => PinIcon,
    PlugIcon: () => PlugIcon,
    PuzzleIcon: () => PuzzleIcon,
    ReloadIcon: () => ReloadIcon,
    SearchIcon: () => SearchIcon,
    SlidersIcon: () => SlidersIcon,
    StarFillIcon: () => StarFillIcon,
    StarIcon: () => StarIcon,
    TrashIcon: () => TrashIcon,
    WarningIcon: () => WarningIcon,
    WrenchIcon: () => WrenchIcon
  });
  function svg2(paths, { viewBox = "0 0 24 24", fill = "none" } = {}) {
    const Icon = ({ size = 4, className, color, style }) => h("svg", {
      width: size * 4,
      height: size * 4,
      viewBox,
      fill,
      className,
      stroke: fill === "none" ? color || "currentColor" : void 0,
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      style: { flexShrink: 0, color, ...style },
      "aria-hidden": true
    }, ...paths.map((d3, i3) => typeof d3 === "string" ? h("path", { d: d3, key: i3 }) : { ...d3, key: i3 }));
    return Icon;
  }
  var PlugIcon = svg2(["M9 2v6", "M15 2v6", "M6 8h12v3a6 6 0 0 1-12 0V8z", "M12 17v5"]);
  var PuzzleIcon = svg2(["M19.4 13a2 2 0 1 0 0-4H18V6a2 2 0 0 0-2-2h-3v1.6a2 2 0 1 1-4 0V4H6a2 2 0 0 0-2 2v3h1.6a2 2 0 1 1 0 4H4v3a2 2 0 0 0 2 2h3v-1.6a2 2 0 1 1 4 0V18h3a2 2 0 0 0 2-2v-3h1.4z"]);
  var PaletteIcon = svg2(["M12 22a10 10 0 1 1 10-10c0 2.8-2.2 4-4 4h-2a2 2 0 0 0-1.4 3.4A1.5 1.5 0 0 1 12 22z", "M7.5 10.5h.01", "M10.5 7h.01", "M15 7.5h.01"]);
  var CodeIcon = svg2(["M16 18l6-6-6-6", "M8 6l-6 6 6 6"]);
  var InfoIcon = svg2(["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z", "M12 16v-4", "M12 8h.01"]);
  var StarIcon = svg2(["M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"]);
  var StarFillIcon = svg2(["M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"], { fill: "currentColor" });
  var PinIcon = svg2(["M12 17v5", "M9 3h6l-1 6 4 4H6l4-4z"]);
  var PinFillIcon = svg2(["M12 17v5", "M9 3h6l-1 6 4 4H6l4-4z"], { fill: "currentColor" });
  var SlidersIcon = svg2(["M4 6h10", "M18 6h2", "M4 12h4", "M12 12h8", "M4 18h12", "M20 18h0", "M16 4v4", "M10 10v4", "M18 16v4"]);
  var WarningIcon = svg2(["M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z", "M12 9v4", "M12 17h.01"]);
  var LockIcon = svg2(["M5 11h14v10H5z", "M8 11V7a4 4 0 0 1 8 0v4"]);
  var CloseIcon = svg2(["M18 6L6 18", "M6 6l12 12"]);
  var ChromiumIcon = svg2(["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z", "M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", "M21.2 8H12", "M3.9 6.1l4.6 7.9", "M10.9 21.9l4.6-7.9"]);
  var WrenchIcon = svg2(["M14.7 6.3a4 4 0 0 0 5 5L21 13l-8 8-3-3 8-8z", "M14.7 6.3L10 2 2 10l4.3 4.7"]);
  var TrashIcon = svg2(["M3 6h18", "M8 6V4h8v2", "M19 6l-1 14H6L5 6"]);
  var EditIcon = svg2(["M12 20h9", "M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"]);
  var CopyIcon = svg2(["M9 9h11v11H9z", "M5 15H4V4h11v1"]);
  var CheckIcon = svg2(["M20 6L9 17l-5-5"]);
  var ReloadIcon = svg2(["M21 12a9 9 0 1 1-3-6.7", "M21 3v6h-6"]);
  var ChevronRightIcon = svg2(["M9 6l6 6-6 6"]);
  var LogoIcon = svg2(["M12 3l8 4.5v9L12 21l-8-4.5v-9z", "M12 8v8", "M8 12h8"]);
  var CircleAlertIcon = svg2(["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z", "M12 8v4", "M12 16h.01"]);
  var EyeIcon = svg2(["M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z", "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"]);
  var ArchiveIcon = svg2(["M3 4h18v4H3z", "M5 8v12h14V8", "M10 12h4"]);
  var KeyboardIcon = svg2(["M2 6h20v12H2z", "M6 10h.01", "M10 10h.01", "M14 10h.01", "M18 10h.01", "M7 14h10"]);
  var BellIcon = svg2(["M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9", "M10.3 21a1.9 1.9 0 0 0 3.4 0"]);
  var SearchIcon = svg2(["M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z", "M21 21l-4.3-4.3"]);

  // .build-deps/UserscriptPP/core/ui/theme.js
  function luminance(color) {
    const m3 = /rgba?\(([^)]+)\)/.exec(color || "");
    if (!m3) return null;
    const [r3, g5, b3, a3 = 1] = m3[1].split(/[\s,/]+/).filter(Boolean).map(Number);
    if (!(a3 > 0)) return null;
    return (0.2126 * r3 + 0.7152 * g5 + 0.0722 * b3) / 255;
  }
  function detectTheme() {
    const site = getSite();
    if (typeof site.theme === "function") {
      try {
        const t3 = site.theme();
        if (t3 === "dark" || t3 === "light") return t3;
      } catch {
      }
    }
    for (const el of [document.body, document.documentElement]) {
      if (!el) continue;
      const l3 = luminance(getComputedStyle(el).backgroundColor);
      if (l3 != null) return l3 < 0.5 ? "dark" : "light";
    }
    try {
      return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    } catch {
      return "light";
    }
  }
  var currentTheme = () => document.documentElement?.getAttribute("data-uspp-bloom-theme") || detectTheme();
  var installed8 = false;
  function installThemeWatcher() {
    if (installed8) return;
    installed8 = true;
    const update2 = () => {
      if (document.documentElement) setAttr(document.documentElement, "data-uspp-bloom-theme", detectTheme());
    };
    update2();
    try {
      matchMedia("(prefers-color-scheme: dark)").addEventListener("change", update2);
    } catch {
    }
    let t3 = 0;
    const later = () => {
      clearTimeout(t3);
      t3 = setTimeout(update2, 50);
    };
    const mo3 = new MutationObserver((recs) => {
      if (recs.some((r3) => r3.attributeName !== "data-uspp-bloom-theme")) later();
    });
    const watch = () => {
      mo3.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style", "data-theme", "data-color-mode"] });
      if (document.body) mo3.observe(document.body, { attributes: true, attributeFilter: ["class", "style", "data-theme"] });
    };
    if (document.body) watch();
    else document.addEventListener("DOMContentLoaded", () => {
      watch();
      update2();
    }, { once: true });
  }

  // .build-deps/UserscriptPP/core/ui/root.js
  var logger42 = new Logger("UI", "#fbcfe8");
  var root3 = null;
  var host = null;
  var shadow = null;
  var retry = 0;
  var layers = /* @__PURE__ */ new Map();
  var listeners9 = /* @__PURE__ */ new Set();
  var emit5 = () => {
    for (const l3 of [...listeners9]) l3();
  };
  var subscribe2 = (fn2) => {
    listeners9.add(fn2);
    return () => listeners9.delete(fn2);
  };
  function addLayer(key, Component) {
    layers.set(key, Component);
    emit5();
  }
  function Root() {
    useSubscription(subscribe2);
    return h(Fragment, null, [...layers].map(([key, C4]) => h(ErrorBoundary, { key, label: key }, h(C4, null))));
  }
  var STOP = ["pointerdown", "mousedown", "touchstart", "focusin", "focusout", "wheel"];
  function ensureRoot({ interactive = false } = {}) {
    if (interactive) wantUi();
    if (root3) {
      if (host && !host.isConnected && document.body) document.body.appendChild(host);
      return true;
    }
    const R3 = getRenderer();
    if (!R3 || !document.body) {
      if (!retry) retry = setTimeout(() => {
        retry = 0;
        ensureRoot();
      }, 300);
      return false;
    }
    installThemeWatcher();
    try {
      host = document.createElement("uspp-bloom-root");
      for (const t3 of STOP) host.addEventListener(t3, (e3) => e3.stopPropagation());
      document.body.appendChild(host);
      let mount3 = host;
      if (getSite()?.uiShadow !== false && typeof host.attachShadow === "function") {
        shadow = host.attachShadow({ mode: "open" });
        mount3 = document.createElement("div");
        mount3.className = "uspp-bloom-shadow-mount";
        shadow.appendChild(mount3);
        attachShadowStyles(shadow);
      }
      root3 = R3.createRoot(mount3);
      root3.render(h(Root, null));
      return true;
    } catch (e3) {
      logger42.error("创建界面根失败", e3);
      host?.remove();
      root3 = null;
      host = null;
      shadow = null;
      return false;
    }
  }
  var queryUi = (sel) => shadow && shadow.querySelector(sel) || document.querySelector(sel);
  function activeElement() {
    let a3 = document.activeElement;
    while (a3 && a3.shadowRoot && a3.shadowRoot.activeElement) a3 = a3.shadowRoot.activeElement;
    return a3;
  }

  // .build-deps/UserscriptPP/core/ui/modal.js
  var logger43 = new Logger("Modal", "#fbcfe8");
  var modals = [];
  var listeners10 = /* @__PURE__ */ new Set();
  var emit6 = () => {
    for (const l3 of [...listeners10]) l3();
  };
  var subscribe3 = (fn2) => {
    listeners10.add(fn2);
    return () => listeners10.delete(fn2);
  };
  var seq2 = 0;
  function topHostDialog() {
    const list2 = [...document.querySelectorAll('[role="dialog"][data-state="open"], [role="alertdialog"][data-state="open"]')].filter((el) => !el.closest("uspp-bloom-root") && !el.closest(".uspp-bloom-overlay"));
    return list2[list2.length - 1] || null;
  }
  function openModal(render8, { modalKey } = {}) {
    const key = modalKey ?? `uspp-bloom-modal-${++seq2}`;
    modals = modals.filter((m3) => m3.key !== key);
    modals.push({ key, render: render8, container: topHostDialog() });
    if (!ensureRoot({ interactive: true })) logger43.debug("界面根尚未就绪,弹窗会在就绪后显示");
    emit6();
    return key;
  }
  function closeModal(key) {
    const before = modals.length;
    modals = modals.filter((m3) => m3.key !== key);
    if (modals.length !== before) emit6();
  }
  function closeAllModals() {
    if (!modals.length) return;
    modals = [];
    emit6();
  }
  var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]';
  var focusables = (el) => [...el.querySelectorAll(FOCUSABLE)].filter((x4) => x4.offsetParent !== null || x4.getClientRects().length > 0);
  var focusSafe = (el) => {
    try {
      el?.focus({ preventScroll: true });
    } catch {
    }
  };
  function ModalFrame({ entry: entry2, isTop }) {
    const onClose = () => closeModal(entry2.key);
    const ref = useRef(null);
    useEffect(() => {
      const prev = activeElement();
      const el = ref.current;
      if (el && !el.contains(activeElement())) focusSafe(el.querySelector("[autofocus]") || el.querySelector('[role="dialog"]') || focusables(el)[0]);
      return () => {
        const now2 = activeElement();
        if (prev && prev.isConnected && (!now2 || now2 === document.body || el?.contains(now2) || !now2.isConnected)) focusSafe(prev);
      };
    }, []);
    useEffect(() => {
      if (!isTop) return;
      const onKey = (e3) => {
        if (e3.key === "Tab") {
          const el = ref.current;
          if (!el) return;
          const list2 = focusables(el);
          if (!list2.length) {
            e3.preventDefault();
            return;
          }
          const first = list2[0], last3 = list2[list2.length - 1], cur = activeElement();
          if (!el.contains(cur)) {
            e3.preventDefault();
            focusSafe(e3.shiftKey ? last3 : first);
          } else if (e3.shiftKey && (cur === first || !list2.includes(cur))) {
            e3.preventDefault();
            focusSafe(last3);
          } else if (!e3.shiftKey && cur === last3) {
            e3.preventDefault();
            focusSafe(first);
          }
          return;
        }
        if (e3.key !== "Escape") return;
        e3.stopImmediatePropagation();
        e3.preventDefault();
        onClose();
      };
      window.addEventListener("keydown", onKey, true);
      return () => window.removeEventListener("keydown", onKey, true);
    }, [isTop]);
    let content;
    try {
      content = entry2.render({ onClose, modalKey: entry2.key });
    } catch (e3) {
      logger43.error("弹窗渲染出错", e3);
      content = null;
    }
    const overlay2 = h("div", {
      ref,
      className: "uspp-bloom-overlay",
      style: entry2.container ? { position: "fixed", zIndex: 2147483e3 } : void 0,
      onMouseDown: (e3) => {
        if (e3.target === e3.currentTarget) e3.currentTarget.dataset.down = "1";
      },
      onClick: (e3) => {
        if (e3.target === e3.currentTarget && e3.currentTarget.dataset.down === "1") onClose();
        e3.currentTarget.dataset.down = "";
      },
      onKeyDown: (e3) => e3.stopPropagation()
    }, h(ErrorBoundary, { fallback: null, label: "modal" }, content));
    const R3 = getRenderer();
    if (entry2.container && entry2.container.isConnected && R3?.createPortal) return R3.createPortal(overlay2, entry2.container);
    return overlay2;
  }
  function ModalHost() {
    useSubscription(subscribe3);
    return h(Fragment, null, modals.map((m3, i3) => h(ModalFrame, { key: m3.key, entry: m3, isTop: i3 === modals.length - 1 })));
  }
  addLayer("modals", ModalHost);
  function ModalCard({ title, subtitle, children, footer, onClose, width }) {
    return h(
      "div",
      { className: "uspp-bloom-modal", role: "dialog", "aria-modal": "true", "aria-label": typeof title === "string" ? title : void 0, tabIndex: -1, style: width ? { width: `min(${width}px, 100%)` } : void 0, onClick: (e3) => e3.stopPropagation() },
      h("button", { type: "button", className: "uspp-bloom-btn uspp-bloom-btn-icon uspp-bloom-modal-close", "aria-label": "Close", onClick: onClose }, h(CloseIcon, { size: 4 })),
      (title || subtitle) && h(
        "div",
        { className: "uspp-bloom-modal-header" },
        title && h("h2", { className: "uspp-bloom-modal-title" }, title),
        subtitle && h("div", { className: "uspp-bloom-modal-subtitle" }, subtitle)
      ),
      h("div", { className: "uspp-bloom-modal-body" }, children),
      footer && h("div", { className: "uspp-bloom-modal-footer" }, footer)
    );
  }
  function confirmDialog({ title, body, confirmText = "Confirm", cancelText = "Cancel", danger = false }) {
    return new Promise((resolve) => {
      let done = false;
      const finish = (v3) => {
        if (!done) {
          done = true;
          resolve(v3);
        }
      };
      const key = openModal(({ onClose }) => h(ModalCard, {
        title,
        width: 420,
        onClose: () => {
          finish(false);
          onClose();
        },
        footer: [
          h("button", { key: "c", type: "button", className: "uspp-bloom-btn", onClick: () => {
            finish(false);
            onClose();
          } }, cancelText),
          h("button", { key: "o", type: "button", className: `uspp-bloom-btn ${danger ? "uspp-bloom-btn-danger" : "uspp-bloom-btn-primary"}`, onClick: () => {
            finish(true);
            onClose();
          } }, confirmText)
        ]
      }, h("div", { className: "uspp-bloom-muted" }, body)));
      const off = subscribe3(() => {
        if (!modals.some((m3) => m3.key === key)) {
          off();
          finish(false);
        }
      });
    });
  }

  // .build-deps/UserscriptPP/core/ui/toast.js
  var logger44 = new Logger("Toast", "#fbcfe8");
  var ToastType = Object.freeze({
    MESSAGE: "MESSAGE",
    SUCCESS: "SUCCESS",
    ERROR: "ERROR",
    INFO: "INFO",
    WARNING: "WARNING",
    LOADING: "LOADING"
  });
  function showToast(message, type = ToastType.MESSAGE, options = {}) {
    const toast = siteToast();
    if (!toast) return fallbackToast(message, type, options);
    try {
      const fn2 = {
        SUCCESS: toast.success,
        ERROR: toast.error,
        INFO: toast.info,
        WARNING: toast.warning,
        LOADING: toast.loading,
        MESSAGE: toast.message
      }[String(type).toUpperCase()] || toast;
      return fn2.call(toast, message, options);
    } catch (e3) {
      logger44.warn("显示 toast 失败", e3);
      return -1;
    }
  }
  function dismissToast(id) {
    if (id && typeof id === "object" && typeof id.remove === "function") {
      id.remove();
      return;
    }
    try {
      siteToast()?.dismiss?.(id);
    } catch {
    }
  }
  function siteToast() {
    const c3 = getSite().components;
    try {
      return (typeof c3 === "function" ? c3("toast") : c3?.toast) ?? null;
    } catch {
      return null;
    }
  }
  var notice = null;
  var listeners11 = /* @__PURE__ */ new Set();
  var emit7 = () => {
    for (const l3 of [...listeners11]) l3();
  };
  var subscribe4 = (fn2) => {
    listeners11.add(fn2);
    return () => listeners11.delete(fn2);
  };
  var timer3 = 0;
  function showNotice2({ message, type = "INFO", action, duration } = {}) {
    clearTimeout(timer3);
    notice = { message, type: String(type).toUpperCase(), action, id: Date.now() };
    ensureRoot({ interactive: true });
    emit7();
    if (duration > 0) timer3 = setTimeout(closeNotice2, duration);
  }
  function closeNotice2() {
    clearTimeout(timer3);
    if (!notice) return;
    notice = null;
    emit7();
  }
  var ICONS2 = { ERROR: WarningIcon, WARNING: WarningIcon, SUCCESS: CheckIcon };
  function NoticeHost() {
    useSubscription(subscribe4);
    if (!notice) return null;
    const Icon = ICONS2[notice.type] || InfoIcon;
    const { action } = notice;
    return h(
      "div",
      { className: "uspp-bloom-notice", "data-type": notice.type, role: "status" },
      h(Icon, { size: 4.5 }),
      h("div", { className: "uspp-bloom-notice-msg" }, notice.message),
      action && h("button", { type: "button", className: "uspp-bloom-btn uspp-bloom-btn-sm", onClick: () => {
        try {
          action.onClick?.();
        } finally {
          if (action.close !== false) closeNotice2();
        }
      } }, action.label),
      h("button", { type: "button", className: "uspp-bloom-btn uspp-bloom-btn-icon", "aria-label": "Close", onClick: closeNotice2 }, h(CloseIcon, { size: 4 }))
    );
  }
  addLayer("notice", NoticeHost);
  var toastHost = null;
  function fallbackToast(message, type = "MESSAGE", { duration = 3500 } = {}) {
    if (!document.body && !document.documentElement) return -1;
    if (!toastHost || !toastHost.isConnected) {
      toastHost = document.createElement("uspp-bloom-toasts");
      const r3 = toastHost.attachShadow({ mode: "open" });
      try {
        const sheet = new CSSStyleSheet();
        sheet.replaceSync(`:host{all:initial}.list{position:fixed;right:16px;bottom:16px;z-index:2147483647;display:flex;flex-direction:column;gap:8px;font:13px/1.4 system-ui,sans-serif}
.t{background:#222;color:#fff;padding:9px 14px;border-radius:10px;box-shadow:0 6px 20px rgba(0,0,0,.3);max-width:360px}.t[data-type=ERROR]{background:#b3261e}.t[data-type=SUCCESS]{background:#1b5e20}`);
        r3.adoptedStyleSheets = [sheet];
      } catch {
      }
      const list2 = document.createElement("div");
      list2.className = "list";
      r3.append(list2);
      (document.body || document.documentElement).appendChild(toastHost);
    }
    const t3 = document.createElement("div");
    t3.className = "t";
    t3.dataset.type = String(type).toUpperCase();
    t3.setAttribute("role", "status");
    t3.textContent = String(message);
    toastHost.shadowRoot.querySelector(".list").append(t3);
    setTimeout(() => t3.remove(), duration);
    return t3;
  }

  // .build-deps/UserscriptPP/core/ui/floating.js
  var subscribe5 = (fn2) => {
    const off = onSlotChange("floating", fn2);
    SettingsStore.addChangeListener("plugins.Settings.floatingPosition", fn2);
    return () => {
      off();
      SettingsStore.removeChangeListener("plugins.Settings.floatingPosition", fn2);
    };
  };
  function FloatingHost() {
    useSubscription(subscribe5);
    const items2 = getSlotItems("floating");
    if (!items2.length) return null;
    const pos = String(PlainSettings.plugins.Settings?.floatingPosition || "bottom-right");
    return h("div", { className: "uspp-bloom-floating", "data-pos": pos, "data-uspp-bloom-floating": "" }, items2.map((d3) => {
      const ctx = {};
      return h(
        ErrorBoundary,
        { key: d3.id, fallback: null, label: `floating:${d3.id}` },
        d3.render ? h(d3.render, ctx) : h("button", {
          type: "button",
          className: "uspp-bloom-floating-btn " + (d3.className || ""),
          title: d3.tooltip ?? d3.label,
          "aria-label": d3.label ?? d3.id,
          disabled: slotValue(d3.disabled, ctx),
          "data-active": String(slotValue(d3.active, ctx)),
          "data-uspp-bloom-floating-item": d3.id,
          onClick: () => {
            try {
              (d3.onSelect || d3.onClick)?.(ctx);
            } catch (e3) {
              console.error("[Userscript++] 悬浮按钮出错", e3);
            }
          }
        }, typeof d3.icon === "function" ? h(d3.icon, { size: 4 }) : d3.icon, d3.icon != null && d3.label ? " " : null, d3.icon == null || d3.showLabel ? d3.label : null)
      );
    }));
  }
  var installed9 = false;
  function installFloating() {
    if (installed9) return;
    installed9 = true;
    addLayer("floating", FloatingHost);
    const tryMount = () => {
      if (getSlotItems("floating").length && !ensureRoot()) setTimeout(tryMount, 500);
    };
    onSlotChange("floating", tryMount);
    tryMount();
  }

  // .build-deps/UserscriptPP/core/ui/styles.css.js
  var LIGHT = `--uspp-bloom-surface-base:#fff;--uspp-bloom-surface-l1:#fff;--uspp-bloom-surface-l2:#f4f4f5;--uspp-bloom-surface-l3:#d4d4d8;--uspp-bloom-fg-primary:#111;--uspp-bloom-fg-secondary:#5f5f66;--uspp-bloom-fg-tertiary:#8a8a93;--uspp-bloom-fg-danger:#e5484d;--uspp-bloom-border-l1:rgb(0 0 0 / .1);--uspp-bloom-border-l2:rgb(0 0 0 / .16);--uspp-bloom-ring:#888;--uspp-bloom-button-ghost-hover:rgb(0 0 0 / .06);`;
  var DARK = `--uspp-bloom-surface-base:#151517;--uspp-bloom-surface-l1:#1c1c1f;--uspp-bloom-surface-l2:#26262a;--uspp-bloom-surface-l3:#3f3f46;--uspp-bloom-fg-primary:#f4f4f5;--uspp-bloom-fg-secondary:#a1a1aa;--uspp-bloom-fg-tertiary:#71717a;--uspp-bloom-fg-danger:#f06a6e;--uspp-bloom-border-l1:rgb(255 255 255 / .1);--uspp-bloom-border-l2:rgb(255 255 255 / .16);--uspp-bloom-ring:#a1a1aa;--uspp-bloom-button-ghost-hover:rgb(255 255 255 / .08);`;
  var UI_CSS = `
:root { ${LIGHT} }
:root[data-uspp-bloom-theme="dark"] { ${DARK} }
uspp-bloom-root { color-scheme: light dark; font-family: system-ui, -apple-system, "Segoe UI", sans-serif; }
uspp-bloom-root { position: fixed; inset: 0; z-index: 2147483000; pointer-events: none; }
uspp-bloom-root > *, .uspp-bloom-shadow-mount > * { pointer-events: auto; }
.uspp-bloom-shadow-mount { display: contents; }
.uspp-bloom-overlay { position: fixed; inset: 0; background: rgb(0 0 0 / 0.5); display: flex; align-items: center; justify-content: center; padding: 16px; pointer-events: auto; animation: uspp-bloom-fade .12s ease-out; }
.uspp-bloom-modal { position: relative; background: var(--uspp-bloom-surface-l1); color: var(--uspp-bloom-fg-primary); border: 1px solid var(--uspp-bloom-border-l1); border-radius: 24px; box-shadow: 0 16px 48px rgb(0 0 0 / .35); width: min(560px, 100%); max-height: min(85vh, 760px); display: flex; flex-direction: column; overflow: hidden; font-size: 14px; animation: uspp-bloom-pop .14s ease-out; }
.uspp-bloom-modal-header { padding: 20px 56px 8px 24px; }
.uspp-bloom-modal-title { font-size: 18px; font-weight: 600; margin: 0; }
.uspp-bloom-modal-subtitle { color: var(--uspp-bloom-fg-secondary); margin-top: 4px; }
.uspp-bloom-modal-body { padding: 8px 24px 16px; overflow-y: auto; }
.uspp-bloom-modal-footer { padding: 12px 24px 20px; display: flex; gap: 8px; justify-content: flex-end; border-top: 1px solid var(--uspp-bloom-border-l1); }
.uspp-bloom-modal-close { position: absolute; top: 14px; right: 14px; }
@keyframes uspp-bloom-fade { from { opacity: 0 } to { opacity: 1 } }
@keyframes uspp-bloom-pop { from { opacity: 0; transform: scale(.97) } to { opacity: 1; transform: none } }

.uspp-bloom-btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: 36px; padding: 0 14px; border-radius: 9999px; border: 1px solid var(--uspp-bloom-border-l2); background: transparent; color: var(--uspp-bloom-fg-primary); font: inherit; font-weight: 500; cursor: pointer; white-space: nowrap; }
.uspp-bloom-btn:hover:not(:disabled) { background: var(--uspp-bloom-button-ghost-hover); }
.uspp-bloom-btn:disabled { opacity: .5; cursor: default; }
.uspp-bloom-btn-primary { background: var(--uspp-bloom-fg-primary); color: var(--uspp-bloom-surface-base); border-color: transparent; }
.uspp-bloom-btn-primary:hover:not(:disabled) { background: var(--uspp-bloom-fg-primary); opacity: .88; }
.uspp-bloom-btn-danger { background: var(--uspp-bloom-fg-danger); color: #fff; border-color: transparent; }
.uspp-bloom-btn-danger:hover:not(:disabled) { background: var(--uspp-bloom-fg-danger); opacity: .88; }
.uspp-bloom-btn-ghost { border-color: transparent; }
.uspp-bloom-btn-icon { width: 32px; height: 32px; padding: 0; border-color: transparent; color: var(--uspp-bloom-fg-secondary); }
.uspp-bloom-btn-icon:hover:not(:disabled) { color: var(--uspp-bloom-fg-primary); }
.uspp-bloom-btn-icon.uspp-bloom-active { color: var(--uspp-bloom-fg-primary); }
.uspp-bloom-btn-sm { height: 30px; padding: 0 10px; font-size: 13px; }

.uspp-bloom-switch { position: relative; width: 44px; height: 24px; border-radius: 9999px; background: var(--uspp-bloom-surface-l3); border: none; cursor: pointer; flex-shrink: 0; padding: 0; transition: background .15s; }
.uspp-bloom-switch[data-checked="true"] { background: var(--uspp-bloom-fg-primary); }
.uspp-bloom-switch::after { content: ""; position: absolute; top: 2px; left: 2px; width: 20px; height: 20px; border-radius: 50%; background: var(--uspp-bloom-surface-base); transition: transform .15s; }
.uspp-bloom-switch[data-checked="true"]::after { transform: translateX(20px); }
.uspp-bloom-switch:disabled { opacity: .5; cursor: not-allowed; }

.uspp-bloom-input, .uspp-bloom-textarea, .uspp-bloom-select { width: 100%; box-sizing: border-box; background: var(--uspp-bloom-surface-l2); color: var(--uspp-bloom-fg-primary); border: 1px solid var(--uspp-bloom-border-l1); border-radius: 12px; padding: 8px 12px; font: inherit; outline: none; }
.uspp-bloom-input:focus, .uspp-bloom-textarea:focus, .uspp-bloom-select:focus { border-color: var(--uspp-bloom-ring); }
.uspp-bloom-select { width: auto; min-width: 140px; }
.uspp-bloom-textarea { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 13px; line-height: 1.5; resize: vertical; min-height: 240px; white-space: pre; tab-size: 4; }
.uspp-bloom-textarea[readonly] { opacity: .6; }

.uspp-bloom-page { display: flex; flex-direction: column; gap: 16px; padding-bottom: 24px; padding-inline-end: 24px; color: var(--uspp-bloom-fg-primary); font-size: 14px; }
.uspp-bloom-row { display: flex; align-items: center; gap: 12px; justify-content: space-between; }
.uspp-bloom-row-text { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.uspp-bloom-row-title { font-weight: 500; }
.uspp-bloom-muted { color: var(--uspp-bloom-fg-secondary); }
.uspp-bloom-small { font-size: 12px; }
.uspp-bloom-section { display: flex; flex-direction: column; gap: 10px; padding: 16px; border: 1px solid var(--uspp-bloom-border-l1); border-radius: 16px; background: var(--uspp-bloom-surface-l1); }
.uspp-bloom-tabs { display: flex; flex-wrap: nowrap; gap: 2px; overflow-x: auto; overflow-y: hidden; scrollbar-width: none; flex-shrink: 0; border-bottom: 1px solid var(--uspp-bloom-border-l1); }
.uspp-bloom-tabs::-webkit-scrollbar { display: none; }
.uspp-bloom-chip { position: relative; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; height: 32px; padding: 0 10px; border: none; border-radius: 8px; background: transparent; color: var(--uspp-bloom-fg-secondary); font: inherit; font-size: 14px; font-weight: 500; white-space: nowrap; cursor: pointer; }
.uspp-bloom-chip:hover { background: var(--uspp-bloom-button-ghost-hover); color: var(--uspp-bloom-fg-primary); }
.uspp-bloom-chip[aria-selected="true"] { color: var(--uspp-bloom-fg-primary); }
.uspp-bloom-chip[aria-selected="true"]::after { content: ""; position: absolute; inset-inline: 8px; bottom: -1px; height: 2px; border-radius: 1px; background: var(--uspp-bloom-fg-primary); }
.uspp-bloom-toolbar { display: flex; flex-wrap: nowrap; gap: 8px; align-items: center; }
.uspp-bloom-toolbar > :not(.uspp-bloom-input) { flex-shrink: 0; width: auto; }
.uspp-bloom-toolbar .uspp-bloom-input { flex: 1; min-width: 0; }
.uspp-bloom-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.uspp-bloom-divider { display: flex; align-items: center; gap: 8px; color: var(--uspp-bloom-fg-tertiary); font-size: 12px; margin: 4px 0; }
.uspp-bloom-divider::before, .uspp-bloom-divider::after { content: ""; flex: 1; height: 1px; background: var(--uspp-bloom-border-l1); }
.uspp-bloom-card { display: flex; flex-direction: column; padding: 0; min-height: 120px; min-width: 0; overflow: hidden; contain: content; border: 1px solid var(--uspp-bloom-border-l1); border-radius: 8px; background: var(--uspp-bloom-surface-l1); }
.uspp-bloom-switch-lock { display: inline-flex; cursor: not-allowed; }
.uspp-bloom-switch-lock button, .uspp-bloom-switch-lock [role="switch"] { opacity: 1 !important; pointer-events: none; }
.uspp-bloom-card[data-failed="true"] { opacity: .5; border-color: color-mix(in srgb, var(--uspp-bloom-fg-danger) 45%, transparent); }
.uspp-bloom-card-body { flex: 1; display: flex; flex-direction: column; gap: 4px; padding: 10px 12px; }
.uspp-bloom-card-head { display: flex; flex-wrap: nowrap; align-items: center; justify-content: space-between; gap: 8px; min-width: 0; }
.uspp-bloom-card-title { flex: 1; display: flex; align-items: center; gap: 6px; min-width: 0; overflow: hidden; }
.uspp-bloom-card-icon { display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; width: 24px; height: 24px; border-radius: 8px; line-height: 0; color: var(--uspp-bloom-fg-primary); background: color-mix(in srgb, var(--uspp-bloom-fg-primary) 10%, transparent); }
.uspp-bloom-card-icon svg { width: 14px; height: 14px; }
.uspp-bloom-card-name { flex-shrink: 1; min-width: 56px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 14px; font-weight: 500; }
.uspp-bloom-card-controls { flex-shrink: 0; display: flex; align-items: center; gap: 6px; }
.uspp-bloom-card-btn { width: 28px; height: 28px; border-radius: 8px; color: var(--uspp-bloom-fg-tertiary); }
.uspp-bloom-card-btn.uspp-bloom-active { color: var(--uspp-bloom-fg-primary); }
.uspp-bloom-card-desc { margin-top: 4px; font-size: 13px; line-height: 1.5; color: var(--uspp-bloom-fg-secondary); display: -webkit-box; -webkit-line-clamp: 2; line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.uspp-bloom-card-sep { height: 1px; background: var(--uspp-bloom-border-l1); }
.uspp-bloom-card-foot { display: flex; flex-wrap: nowrap; align-items: center; gap: 6px; padding: 6px 12px; min-height: 22px; }
.uspp-bloom-card-authors { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 11px; color: var(--uspp-bloom-fg-tertiary); }
.uspp-bloom-card-foot .uspp-bloom-sites { margin-top: 0; flex-shrink: 0; }
.uspp-bloom-card-preview { display: inline-flex; align-items: center; gap: 4px; height: 22px; padding: 0 8px; border-radius: 6px; border: none; background: transparent; color: var(--uspp-bloom-fg-tertiary); font: inherit; font-size: 11px; cursor: pointer; flex-shrink: 0; }
.uspp-bloom-card-preview:hover { color: var(--uspp-bloom-fg-primary); background: var(--uspp-bloom-button-ghost-hover); }
.uspp-bloom-badge { flex-shrink: 0; white-space: nowrap; display: inline-flex; align-items: center; height: 18px; padding: 0 6px; border-radius: 6px; font-size: 11px; font-weight: 600; background: var(--uspp-bloom-fg-primary); color: var(--uspp-bloom-surface-base); }
.uspp-bloom-icon-badge { display: inline-flex; align-items: center; flex-shrink: 0; line-height: 0; color: var(--uspp-bloom-fg-tertiary); }
.uspp-bloom-icon-badge.uspp-bloom-warn { color: var(--uspp-bloom-fg-danger); }
.uspp-bloom-empty { padding: 32px 8px; text-align: center; color: var(--uspp-bloom-fg-secondary); }
.uspp-bloom-banner { display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-radius: 14px; background: var(--uspp-bloom-surface-l2); }
.uspp-bloom-backup { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 12px; margin-top: 18px; padding: 12px 14px; border-radius: 14px; border: 1px solid var(--uspp-bloom-border-l1); }
.uspp-bloom-backup-text { flex: 1 1 220px; display: flex; flex-direction: column; gap: 2px; }
.uspp-bloom-sites { white-space: nowrap; display: flex; align-items: center; gap: 8px; margin-top: 6px; }
.uspp-bloom-card-timing { flex-shrink: 0; font-size: 11px; color: var(--uspp-bloom-fg-secondary); white-space: nowrap; font-variant-numeric: tabular-nums; }
.uspp-bloom-card-timing[data-error="true"] { color: var(--uspp-bloom-fg-danger); }
.uspp-bloom-site-badge { flex-shrink: 0; font-size: 11px; padding: 0 6px; border-radius: 6px; color: var(--uspp-bloom-fg-secondary); border: 1px solid var(--uspp-bloom-border-l1); white-space: nowrap; }
.uspp-bloom-panel { display: grid; grid-template-columns: 168px minmax(0, 1fr); gap: 20px; align-items: start; }
.uspp-bloom-panel-nav { position: sticky; top: 0; display: flex; flex-direction: column; gap: 2px; }
.uspp-bloom-panel-nav-item { display: flex; align-items: center; gap: 10px; height: 36px; padding: 0 10px; border: none; border-radius: 10px; background: transparent; color: var(--uspp-bloom-fg-secondary); font: inherit; font-size: 14px; font-weight: 500; white-space: nowrap; text-align: start; cursor: pointer; }
.uspp-bloom-panel-nav-item:hover { background: var(--uspp-bloom-button-ghost-hover); color: var(--uspp-bloom-fg-primary); }
.uspp-bloom-panel-nav-item[aria-selected="true"] { background: var(--uspp-bloom-surface-l2); color: var(--uspp-bloom-fg-primary); }
.uspp-bloom-panel-nav-item span { overflow: hidden; text-overflow: ellipsis; }
.uspp-bloom-panel-content { min-width: 0; }
.uspp-bloom-modal:has(.uspp-bloom-panel) { container-type: inline-size; }
@container (max-width: 760px) {
  .uspp-bloom-panel { grid-template-columns: 44px minmax(0, 1fr); gap: 14px; }
  .uspp-bloom-panel-nav-item { justify-content: center; padding: 0; }
  .uspp-bloom-panel-nav-item span { display: none; }
}
.uspp-bloom-panel .uspp-bloom-page { padding-inline-end: 0; }
.uspp-bloom-floating { position: fixed; z-index: 2147482000; display: flex; flex-direction: column; gap: 8px; pointer-events: auto; }
.uspp-bloom-floating[data-pos="bottom-right"] { right: 16px; bottom: 16px; }
.uspp-bloom-floating[data-pos="bottom-left"] { left: 16px; bottom: 16px; }
.uspp-bloom-floating[data-pos="top-right"] { right: 16px; top: 16px; }
.uspp-bloom-floating[data-pos="top-left"] { left: 16px; top: 16px; }
.uspp-bloom-floating-btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-width: 40px; height: 40px; padding: 0 12px; border-radius: 9999px; border: 1px solid var(--uspp-bloom-border-l2); background: var(--uspp-bloom-surface-l1); color: var(--uspp-bloom-fg-primary); box-shadow: 0 4px 16px rgb(0 0 0 / .18); font: inherit; cursor: pointer; }
.uspp-bloom-floating-btn:hover:not(:disabled) { background: var(--uspp-bloom-surface-l2); }
.uspp-bloom-floating-btn[data-active="true"] { background: var(--uspp-bloom-fg-primary); color: var(--uspp-bloom-surface-base); }
.uspp-bloom-error { color: var(--uspp-bloom-fg-danger); font-size: 13px; }
.uspp-bloom-setting { display: flex; flex-direction: column; gap: 6px; padding: 12px 0; border-bottom: 1px solid var(--uspp-bloom-border-l1); }
.uspp-bloom-setting:last-child { border-bottom: none; }
.uspp-bloom-slider-row { display: flex; gap: 12px; align-items: center; }
.uspp-bloom-slider-row input[type=range] { flex: 1; }
.uspp-bloom-tip { display: inline-flex; align-items: center; color: var(--uspp-bloom-fg-secondary); cursor: help; margin-left: 4px; }

.uspp-bloom-notice { position: fixed; left: 50%; bottom: 24px; transform: translateX(-50%); display: flex; align-items: center; gap: 10px; max-width: min(640px, calc(100vw - 32px)); padding: 10px 12px 10px 16px; border-radius: 16px; background: var(--uspp-bloom-surface-l2); color: var(--uspp-bloom-fg-primary); border: 1px solid var(--uspp-bloom-border-l2); box-shadow: 0 8px 32px rgb(0 0 0 / .3); font-size: 14px; pointer-events: auto; }
.uspp-bloom-notice[data-type="ERROR"] { border-color: var(--uspp-bloom-fg-danger); }
.uspp-bloom-notice-msg { flex: 1; }

.uspp-bloom-menu-icon { display: inline-flex; margin-inline-end: 8px; color: var(--uspp-bloom-fg-secondary); }
.uspp-bloom-preview { display: flex; flex-direction: column; gap: 8px; margin: 4px 0 12px; }
.uspp-bloom-preview-head { display: flex; align-items: center; gap: 8px; min-height: 32px; }
.uspp-bloom-preview-title { font-weight: 600; }
.uspp-bloom-preview-nav { margin-left: auto; display: flex; align-items: center; gap: 2px; }
.uspp-bloom-preview-img { display: block; max-width: 100%; max-height: 300px; margin: 0 auto; border-radius: 12px; border: 1px solid var(--uspp-bloom-border-l1); object-fit: contain; background: var(--uspp-bloom-surface-l2); }
.uspp-bloom-preview-live { padding: 14px; border-radius: 14px; border: 1px dashed var(--uspp-bloom-border-l2); background: var(--uspp-bloom-surface-l2); overflow: auto; max-height: 320px; }
.uspp-bloom-preview-empty { padding: 24px 8px; text-align: center; border-radius: 14px; background: var(--uspp-bloom-surface-l2); }
.uspp-bloom-preview-compare { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 10px; }
.uspp-bloom-preview-compare figure { margin: 0; display: flex; flex-direction: column; gap: 4px; }
.uspp-bloom-preview-compare figcaption { text-align: center; font-size: 12px; color: var(--uspp-bloom-fg-secondary); }
.uspp-bloom-preview-caption { text-align: center; }
.uspp-bloom-preview-slots { display: flex; flex-direction: column; gap: 8px; border-style: solid; }
.uspp-bloom-preview-slot { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.uspp-bloom-preview-chip { display: inline-flex; align-items: center; gap: 6px; height: 30px; padding: 0 12px; border-radius: 9999px; border: 1px solid var(--uspp-bloom-border-l2); background: var(--uspp-bloom-surface-l1); font-weight: 500; font-size: 13px; }
.uspp-bloom-code { position: relative; }
.uspp-bloom-code-hl { position: absolute; inset: 0; margin: 0; overflow: hidden; pointer-events: none; box-sizing: border-box; border: 1px solid transparent; border-radius: 12px; padding: 8px 12px; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 13px; line-height: 1.5; white-space: pre; tab-size: 4; color: var(--uspp-bloom-fg-primary); background: var(--uspp-bloom-surface-l2); }
.uspp-bloom-code .uspp-bloom-code-input { position: relative; background: transparent; color: transparent; caret-color: var(--uspp-bloom-fg-primary); }
.uspp-bloom-code .uspp-bloom-code-input::selection { background: color-mix(in srgb, var(--uspp-bloom-ring) 40%, transparent); color: transparent; }
.uspp-bloom-code .uspp-bloom-code-input::placeholder { color: var(--uspp-bloom-fg-tertiary); }
.uspp-bloom-code-readonly .uspp-bloom-code-hl { opacity: .6; }
.uspp-bloom-code .uspp-bloom-code-input[readonly] { opacity: 1; }
.uspp-bloom-hl-comment { color: var(--uspp-bloom-fg-tertiary); font-style: italic; }
.uspp-bloom-hl-string { color: #16a34a; }
.uspp-bloom-hl-at, .uspp-bloom-hl-important { color: #c026d3; }
.uspp-bloom-hl-selector { color: #2563eb; }
.uspp-bloom-hl-property, .uspp-bloom-hl-variable { color: #0891b2; }
.uspp-bloom-hl-value, .uspp-bloom-hl-function { color: var(--uspp-bloom-fg-primary); }
.uspp-bloom-hl-number, .uspp-bloom-hl-color { color: #ea580c; }
.uspp-bloom-hl-punct { color: var(--uspp-bloom-fg-secondary); }
[data-uspp-bloom-theme="dark"] .uspp-bloom-hl-string { color: #4ade80; }
[data-uspp-bloom-theme="dark"] .uspp-bloom-hl-at, [data-uspp-bloom-theme="dark"] .uspp-bloom-hl-important { color: #e879f9; }
[data-uspp-bloom-theme="dark"] .uspp-bloom-hl-selector { color: #60a5fa; }
[data-uspp-bloom-theme="dark"] .uspp-bloom-hl-property, [data-uspp-bloom-theme="dark"] .uspp-bloom-hl-variable { color: #22d3ee; }
[data-uspp-bloom-theme="dark"] .uspp-bloom-hl-number, [data-uspp-bloom-theme="dark"] .uspp-bloom-hl-color { color: #fb923c; }
.uspp-bloom-textarea-plain { resize: vertical; min-height: 72px; line-height: 1.5; }
.uspp-bloom-section-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
.uspp-bloom-hint { display: flex; flex-direction: column; gap: 4px; padding: 10px 12px; border-radius: 12px; border: 1px solid var(--uspp-bloom-border-l1); background: var(--uspp-bloom-surface-l2); font-size: 13px; color: var(--uspp-bloom-fg-primary); }
.uspp-bloom-hint[data-type="warn"] { border-color: color-mix(in srgb, #f59e0b 45%, transparent); background: color-mix(in srgb, #f59e0b 10%, var(--uspp-bloom-surface-l1)); }
.uspp-bloom-hint[data-type="danger"] { border-color: color-mix(in srgb, var(--uspp-bloom-fg-danger) 45%, transparent); background: color-mix(in srgb, var(--uspp-bloom-fg-danger) 8%, var(--uspp-bloom-surface-l1)); }
.uspp-bloom-hint[data-type="success"] { border-color: color-mix(in srgb, #22c55e 45%, transparent); background: color-mix(in srgb, #22c55e 8%, var(--uspp-bloom-surface-l1)); }
.uspp-bloom-hint-title { font-weight: 600; }
.uspp-bloom-error-detail { margin: 6px 0 0; max-height: 200px; overflow: auto; font-size: 12px; white-space: pre-wrap; word-break: break-word; color: var(--uspp-bloom-fg-secondary); }
.uspp-bloom-color-swatch { width: 32px; height: 32px; padding: 0; border: 1px solid var(--uspp-bloom-border-l2); border-radius: 8px; background: none; cursor: pointer; }
.uspp-bloom-checkbox { width: 16px; height: 16px; accent-color: var(--uspp-bloom-fg-primary); cursor: pointer; }
.uspp-bloom-selection-bar { position: sticky; bottom: 0; display: flex; align-items: center; gap: 12px; padding: 8px 12px; border: 1px solid var(--uspp-bloom-border-l2); border-radius: 12px; background: var(--uspp-bloom-surface-l1); box-shadow: 0 6px 20px rgb(0 0 0 / .15); }
.uspp-bloom-setting-fieldset { border: 0; margin: 0; padding: 0; min-width: 0; }
.uspp-bloom-setting-disabled { opacity: .5; }
.uspp-bloom-setting-error { margin-top: 6px; font-size: 12px; color: var(--uspp-bloom-fg-danger); }
.uspp-bloom-setting-flash { outline: 2px solid var(--uspp-bloom-ring); outline-offset: 4px; border-radius: 8px; transition: outline-color .4s; }
.uspp-bloom-plugin-about { margin-bottom: 12px; }
.uspp-bloom-notify-stack { position: fixed; right: 16px; bottom: 16px; z-index: 2147483600; display: flex; flex-direction: column; gap: 8px; width: min(360px, calc(100vw - 32px)); pointer-events: none; }
.uspp-bloom-notify { display: flex; align-items: flex-start; gap: 10px; padding: 10px 8px 10px 14px; border-radius: 14px; background: var(--uspp-bloom-surface-l2); color: var(--uspp-bloom-fg-primary); border: 1px solid var(--uspp-bloom-border-l2); box-shadow: 0 8px 32px rgb(0 0 0 / .3); font-size: 14px; pointer-events: auto; animation: uspp-bloom-fade .12s ease-out; }
.uspp-bloom-notify[data-clickable] { cursor: pointer; }
.uspp-bloom-notify[data-type="ERROR"] { border-color: var(--uspp-bloom-fg-danger); }
.uspp-bloom-notify-text { flex: 1; min-width: 0; }
.uspp-bloom-notify-title { font-weight: 600; }
.uspp-bloom-notify-body { color: var(--uspp-bloom-fg-secondary); font-size: 13px; margin-top: 2px; word-break: break-word; }
.uspp-bloom-notify-log[data-clickable] { cursor: pointer; }
.uspp-bloom-palette { width: min(640px, calc(100vw - 32px)); max-height: min(520px, calc(100vh - 96px)); align-self: flex-start; margin-top: 10vh; display: flex; flex-direction: column; border-radius: 16px; background: var(--uspp-bloom-surface-l1); color: var(--uspp-bloom-fg-primary); border: 1px solid var(--uspp-bloom-border-l2); box-shadow: 0 16px 48px rgb(0 0 0 / .35); overflow: hidden; }
.uspp-bloom-palette-input { margin: 10px; width: auto; }
.uspp-bloom-palette-list { overflow: auto; padding: 0 6px 6px; }
.uspp-bloom-palette-item { display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: 10px; cursor: pointer; }
.uspp-bloom-palette-item[aria-selected="true"] { background: var(--uspp-bloom-button-ghost-hover); }
.uspp-bloom-palette-kind { flex: none; width: 64px; font-size: 11px; text-transform: uppercase; letter-spacing: .04em; color: var(--uspp-bloom-fg-tertiary); }
.uspp-bloom-palette-text { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.uspp-bloom-palette-text > * { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.uspp-bloom-kbd { display: inline-block; min-width: 48px; padding: 2px 8px; border-radius: 6px; border: 1px solid var(--uspp-bloom-border-l2); background: var(--uspp-bloom-surface-l2); font: 12px ui-monospace, monospace; text-align: center; color: var(--uspp-bloom-fg-primary); }
.uspp-bloom-kbd[data-empty] { color: var(--uspp-bloom-fg-tertiary); }
.uspp-bloom-keybind { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 6px; }
.uspp-bloom-keybind .uspp-bloom-setting-error { flex-basis: 100%; text-align: right; }
.uspp-bloom-stack { margin: 6px 0 0; max-height: 180px; overflow: auto; font-size: 12px; white-space: pre-wrap; word-break: break-word; color: var(--uspp-bloom-fg-secondary); }
.uspp-bloom-slot-button { display: inline-flex; align-items: center; gap: 4px; }
.uspp-bloom-changelog { display: flex; flex-direction: column; gap: 10px; }
.uspp-bloom-changelog-notes { margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px; }
/* 弹窗本身获得焦点时(打开弹窗时焦点先放在这里)不画焦点框 */
.uspp-bloom-modal:focus { outline: none; }
/* 系统设置了"减少动态效果"时去掉动画和过渡 */
@media (prefers-reduced-motion: reduce) {
  [class^="uspp-bloom-"], [class*=" uspp-bloom-"], [class^="uspp-bloom-"]::after, [class*=" uspp-bloom-"]::after { animation: none !important; transition: none !important; }
}
`;

  // .build-deps/UserscriptPP/core/lib/diagnostics.js
  var patchSummary = () => null;
  function setPatchSummary(fn2) {
    patchSummary = fn2;
  }
  function collectDiagnostics() {
    const info = GM2.info;
    const ua = (() => {
      try {
        return W3.navigator.userAgent;
      } catch {
        return "?";
      }
    })();
    const all = Object.values(plugins2);
    const enabled = all.filter((p3) => isPluginEnabled2(p3.name));
    const failed2 = enabled.filter((p3) => pluginPhase(p3) === "failed");
    let patches2 = null;
    try {
      patches2 = patchSummary();
    } catch {
      patches2 = null;
    }
    const lines = [
      `${SCRIPT_NAME} ${VERSION} (${BUILD_TYPE}) · script ID ${SCRIPT_ID} · Userscript++ ${FRAMEWORK_VERSION} · API ${API_VERSION}`,
      `Script manager: ${`${info?.scriptHandler ?? "unknown"} ${info?.version ?? ""}`.trim()}${missingCapabilities().length ? ` · missing: ${missingCapabilities().join(", ")}` : ""}`,
      `Browser: ${ua}`,
      `Site: ${getSite().id} · ${(() => {
        try {
          return W3.location.origin + W3.location.pathname;
        } catch {
          return "?";
        }
      })()}`,
      `Safe mode: ${isSafeMode() ? `on (${safeModeReason()})` : "off"}${bootTrackingAvailable() ? "" : " · crash detection unavailable (no sessionStorage)"}`,
      `Plugins: ${enabled.length} enabled of ${all.length}`,
      `Enabled: ${enabled.map((p3) => p3.name + (p3.started ? "" : ` (${pluginPhase(p3)})`)).join(", ") || "none"}`,
      `Failed to start: ${failed2.map((p3) => `${p3.name}: ${p3.startError?.message ?? "unknown"}`).join("; ") || "none"}`
    ];
    const blocked2 = blockedRequests();
    if (blocked2.length) lines.push(`Blocked requests: ${[...new Set(blocked2.map((b3) => b3.plugin ? `${b3.host} (${b3.plugin})` : b3.host))].join(", ")}`);
    const errs = pluginErrorStats();
    if (errs.length) lines.push(`Runtime errors: ${errs.slice(0, 8).map((e3) => `${e3.name} ×${e3.count}${e3.tripped ? " (turned off)" : ""}: ${e3.last?.where ?? "?"}: ${e3.last?.message ?? ""}`.slice(0, 200)).join("; ")}`);
    const dead = Object.entries(deadSelfHits());
    if (dead.length) lines.push(`Patches calling stopped plugins: ${dead.map(([n2, c3]) => `${n2} ×${c3}`).join(", ")}`);
    const slow = slowestStarts(5);
    if (slow.length) lines.push(`Slowest starts: ${slow.map((s3) => `${s3.name} ${s3.ms} ms`).join(", ")}`);
    if (patches2) lines.push(`Patches: ${JSON.stringify(patches2)}`);
    const logs = recentLogs();
    lines.push(`Recent warnings and errors (${logs.length}):`);
    for (const l3 of logs) lines.push(`  ${l3.at} [${l3.level}] ${l3.source}: ${l3.text}`);
    return lines.join("\n");
  }
  var MAX_URL = 7e3;
  function githubIssueUrl(supportURL, title, body) {
    const m3 = /^https:\/\/github\.com\/([\w.-]+)\/([\w.-]+)/.exec(String(supportURL || ""));
    if (!m3) return null;
    const repo = m3[2].replace(/\.git$/, "");
    return `https://github.com/${m3[1]}/${repo}/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
  }
  function issueBody(diagnostics) {
    return [
      "**What happened?**",
      "",
      "",
      "**Steps to reproduce**",
      "",
      "1. ",
      "",
      "<details><summary>Diagnostic info</summary>",
      "",
      "```",
      diagnostics,
      "```",
      "",
      "</details>"
    ].join("\n");
  }
  function reportIssueTarget(supportURL, diagnostics) {
    const title = `[${SCRIPT_NAME} ${VERSION}] `;
    let url = githubIssueUrl(supportURL, title, issueBody(diagnostics));
    if (!url) return { url: supportURL, copied: true, truncated: false };
    if (url.length <= MAX_URL) return { url, copied: false, truncated: false };
    let lines = diagnostics.split("\n");
    while (lines.length > 1 && url.length > MAX_URL) {
      lines = lines.slice(0, -1);
      url = githubIssueUrl(supportURL, title, issueBody([...lines, "… (truncated; the full text is on your clipboard)"].join("\n")));
    }
    return { url, copied: true, truncated: true };
  }

  // .build-deps/UserscriptPP/core/settings/Palette.js
  var PALETTE_KEY = "uspp-bloom-palette";
  var openPluginFn = () => {
  };
  function setPaletteOpener(fn2) {
    openPluginFn = fn2;
  }
  function fuzzyScore(query2, text) {
    const q4 = query2.toLowerCase().trim(), t3 = String(text || "").toLowerCase();
    if (!q4) return 0;
    if (t3.includes(q4)) return 100 - t3.indexOf(q4) + (t3.startsWith(q4) ? 50 : 0);
    let ti = 0, score2 = 0, streak = 0;
    for (const ch of q4) {
      if (ch === " ") continue;
      const i3 = t3.indexOf(ch, ti);
      if (i3 < 0) return -1;
      streak = i3 === ti ? streak + 1 : 0;
      score2 += 1 + streak + (i3 === 0 || /[\s._-]/.test(t3[i3 - 1]) ? 3 : 0);
      ti = i3 + 1;
    }
    return score2;
  }
  function entries4() {
    const out = [];
    for (const c3 of getCommands()) out.push({ kind: "Command", id: `cmd:${c3.id}`, title: c3.name, sub: c3.description || c3.plugin || "", key: keyFor(c3.id), words: [c3.name, ...c3.keywords || [], c3.plugin || ""].join(" "), usage: usageOf(c3.id), run: () => runCommand(c3.id) });
    for (const p3 of Object.values(plugins2)) {
      if (p3.hidden || p3.chromiumOnly && !isChromium()) continue;
      out.push({ kind: "Plugin", id: `plugin:${p3.name}`, title: p3.name, sub: `${isPluginEnabled2(p3.name) ? "Enabled" : "Disabled"} · ${p3.description || ""}`, words: [p3.name, p3.description, ...p3.tags || []].join(" "), usage: 0, run: () => openPluginFn(p3.name) });
      for (const [key, s3] of getVisibleSettings(p3)) {
        out.push({ kind: "Setting", id: `setting:${p3.name}.${key}`, title: humanizeKey(key), sub: `${p3.name}${s3.description ? ` · ${s3.description}` : ""}`, words: [key, humanizeKey(key), s3.description, p3.name].join(" "), usage: 0, run: () => openPluginFn(p3.name, key) });
      }
    }
    return out;
  }
  function Palette({ onClose }) {
    const [q4, setQ] = useState("");
    const [sel, setSel] = useState(0);
    const input = useRef(null);
    const all = useMemo(entries4, []);
    const list2 = useMemo(() => {
      if (!q4.trim()) return all.filter((e3) => e3.kind === "Command").sort((a3, b3) => b3.usage - a3.usage || a3.title.localeCompare(b3.title)).slice(0, 30);
      return all.map((e3) => ({ e: e3, s: Math.max(fuzzyScore(q4, e3.title) * 2, fuzzyScore(q4, e3.words)) })).filter((x4) => x4.s >= 0).sort((a3, b3) => b3.s - a3.s || b3.e.usage - a3.e.usage).slice(0, 30).map((x4) => x4.e);
    }, [q4, all]);
    useEffect(() => {
      input.current?.focus();
    }, []);
    useEffect(() => {
      setSel(0);
    }, [q4]);
    const pick2 = (e3) => {
      if (!e3) return;
      onClose();
      setTimeout(() => e3.run(), 0);
    };
    const onKeyDown2 = (ev) => {
      if (ev.key === "ArrowDown") {
        ev.preventDefault();
        setSel((i3) => Math.min(i3 + 1, list2.length - 1));
      } else if (ev.key === "ArrowUp") {
        ev.preventDefault();
        setSel((i3) => Math.max(i3 - 1, 0));
      } else if (ev.key === "Enter") {
        ev.preventDefault();
        pick2(list2[sel]);
      } else if (ev.key === "Escape") {
        ev.preventDefault();
        onClose();
      }
    };
    return h(
      "div",
      { className: "uspp-bloom-palette", role: "dialog", "aria-label": "Search", "data-uspp-bloom-palette": "" },
      h("input", { ref: input, className: "uspp-bloom-input uspp-bloom-palette-input", placeholder: "Search commands, plugins and settings…", value: q4, onInput: (e3) => setQ(e3.target.value), onChange: (e3) => setQ(e3.target.value), onKeyDown: onKeyDown2 }),
      h("div", { className: "uspp-bloom-palette-list", role: "listbox" }, list2.length ? list2.map((e3, i3) => h(
        "div",
        {
          key: e3.id,
          role: "option",
          "aria-selected": String(i3 === sel),
          className: "uspp-bloom-palette-item",
          "data-uspp-bloom-palette-item": e3.id,
          onMouseEnter: () => setSel(i3),
          onClick: () => pick2(e3)
        },
        h("span", { className: "uspp-bloom-palette-kind" }, e3.kind),
        h("span", { className: "uspp-bloom-palette-text" }, h("span", { className: "uspp-bloom-palette-title" }, e3.title), e3.sub && h("span", { className: "uspp-bloom-muted uspp-bloom-small" }, e3.sub)),
        e3.key && h("kbd", { className: "uspp-bloom-kbd" }, e3.key)
      )) : h("div", { className: "uspp-bloom-empty" }, "No results."))
    );
  }
  function openPalette() {
    openModal(({ onClose }) => h(Palette, { onClose }), { modalKey: PALETTE_KEY });
  }
  var closePalette = () => closeModal(PALETTE_KEY);

  // .build-deps/UserscriptPP/core/ui/notify.js
  var logger45 = new Logger("Notify", "#fbcfe8");
  var MAX_HISTORY = 50;
  var MAX_SHOWN = 4;
  var shown3 = [];
  var history = [];
  var listeners12 = /* @__PURE__ */ new Set();
  var emit8 = () => {
    for (const l3 of [...listeners12]) l3();
  };
  var subscribeNotifications = (fn2) => {
    listeners12.add(fn2);
    return () => listeners12.delete(fn2);
  };
  var getNotificationHistory = () => history.slice();
  function clearNotificationHistory() {
    history.length = 0;
    emit8();
  }
  var seq3 = 0;
  function notify3(opts = {}) {
    const n2 = { id: ++seq3, at: Date.now(), type: String(opts.type || "INFO").toUpperCase(), title: opts.title ?? SCRIPT_NAME, body: opts.body ?? "", icon: opts.icon, onClick: opts.onClick, plugin: opts.plugin };
    history.unshift(n2);
    if (history.length > MAX_HISTORY) history.length = MAX_HISTORY;
    shown3 = [n2, ...shown3].slice(0, MAX_SHOWN);
    ensureRoot();
    emit8();
    const close2 = () => {
      if (!shown3.includes(n2)) return;
      shown3 = shown3.filter((x4) => x4 !== n2);
      emit8();
    };
    const duration = opts.duration ?? 5e3;
    if (duration > 0) setTimeout(close2, duration);
    if (opts.system) sendSystem(n2);
    return close2;
  }
  function sendSystem(n2) {
    const text = typeof n2.body === "string" ? n2.body : "";
    try {
      if (GM2.notification) {
        GM2.notification({ title: String(n2.title), text: text || " ", onclick: () => {
          try {
            n2.onClick?.();
          } catch (e3) {
            logger45.error(e3);
          }
        } });
        return;
      }
      const N3 = W3.Notification;
      if (N3?.permission === "granted") {
        const x4 = new N3(String(n2.title), { body: text });
        x4.onclick = () => n2.onClick?.();
      }
    } catch (e3) {
      logger45.debug("系统通知失败", e3);
    }
  }
  function NotifyHost() {
    useSubscription(subscribeNotifications);
    if (!shown3.length) return null;
    return h("div", { className: "uspp-bloom-notify-stack" }, shown3.map((n2) => h(
      "div",
      {
        key: n2.id,
        className: "uspp-bloom-notify",
        "data-type": n2.type,
        role: "status",
        "data-clickable": n2.onClick ? "" : void 0,
        onClick: () => {
          if (!n2.onClick) return;
          try {
            n2.onClick();
          } catch (e3) {
            logger45.error("通知点击处理出错", e3);
          }
          shown3 = shown3.filter((x4) => x4 !== n2);
          emit8();
        }
      },
      n2.icon && h("div", { className: "uspp-bloom-notify-icon" }, typeof n2.icon === "function" ? h(n2.icon, { size: 5 }) : n2.icon),
      h(
        "div",
        { className: "uspp-bloom-notify-text" },
        h("div", { className: "uspp-bloom-notify-title" }, n2.title),
        n2.body && h("div", { className: "uspp-bloom-notify-body" }, n2.body)
      ),
      h("button", { type: "button", className: "uspp-bloom-btn uspp-bloom-btn-icon", "aria-label": "Close", onClick: (e3) => {
        e3.stopPropagation();
        shown3 = shown3.filter((x4) => x4 !== n2);
        emit8();
      } }, h(CloseIcon, { size: 4 }))
    )));
  }
  addLayer("notify", NotifyHost);

  // .build-deps/UserscriptPP/core/lib/updater.js
  var logger46 = new Logger("Updater", "#fda4af");
  var UPDATE_INFO = true ? null : null;
  var CHANGELOG = typeof define_USPP_CHANGELOG_default !== "undefined" ? define_USPP_CHANGELOG_default : [];
  var DAY = 24 * 60 * 60 * 1e3;
  function compareVersions(a3, b3) {
    const split = (v3) => {
      const s3 = String(v3 ?? "").trim().replace(/^v/i, "").split("+")[0];
      const i3 = s3.indexOf("-");
      return i3 < 0 ? [s3, null] : [s3.slice(0, i3), s3.slice(i3 + 1)];
    };
    const [ma, pa] = split(a3), [mb, pb] = split(b3);
    const na = ma.split(/[^\d]+/).filter(Boolean).map(Number), nb = mb.split(/[^\d]+/).filter(Boolean).map(Number);
    for (let i3 = 0; i3 < Math.max(na.length, nb.length); i3++) {
      const x4 = na[i3] ?? 0, y3 = nb[i3] ?? 0;
      if (x4 !== y3) return x4 > y3 ? 1 : -1;
    }
    if (pa === pb) return 0;
    if (pa === null) return 1;
    if (pb === null) return -1;
    const ia = pa.split("."), ib = pb.split(".");
    for (let i3 = 0; i3 < Math.max(ia.length, ib.length); i3++) {
      const x4 = ia[i3], y3 = ib[i3];
      if (x4 === void 0) return -1;
      if (y3 === void 0) return 1;
      if (x4 === y3) continue;
      const dx = /^\d+$/.test(x4), dy = /^\d+$/.test(y3);
      if (dx && dy) return Number(x4) > Number(y3) ? 1 : -1;
      if (dx !== dy) return dx ? -1 : 1;
      return x4 > y3 ? 1 : -1;
    }
    return 0;
  }
  var parseMetaVersion = (text) => /^\/\/\s*@version\s+(\S+)/m.exec(String(text))?.[1] ?? null;
  var state2 = { checking: false, last: null, listeners: /* @__PURE__ */ new Set() };
  var emit9 = () => {
    for (const fn2 of [...state2.listeners]) {
      try {
        fn2();
      } catch {
      }
    }
  };
  var subscribeUpdates = (fn2) => {
    state2.listeners.add(fn2);
    return () => state2.listeners.delete(fn2);
  };
  var lastCheck = () => state2.last;
  var isChecking = () => state2.checking;
  var canUpdate = () => !!UPDATE_INFO?.meta;
  var sys2 = () => Settings.plugins.Settings;
  var RETRY_AFTER = [5 * 60 * 1e3, 30 * 60 * 1e3, 2 * 60 * 60 * 1e3, 6 * 60 * 60 * 1e3];
  var inflight2 = null;
  function checkForUpdate() {
    if (!canUpdate()) return Promise.resolve({ hasUpdate: false, error: "no-update-url" });
    if (inflight2) return inflight2;
    state2.checking = true;
    emit9();
    inflight2 = (async () => {
      let res;
      try {
        const r3 = await fetchExternal(`${UPDATE_INFO.meta}${UPDATE_INFO.meta.includes("?") ? "&" : "?"}t=${Date.now()}`);
        if (!r3.ok) throw new Error(`HTTP ${r3.status}`);
        const latest = parseMetaVersion(await r3.text());
        if (!latest) throw new Error("no @version in meta file");
        res = { at: Date.now(), current: VERSION, latest, hasUpdate: compareVersions(latest, VERSION) > 0, error: null };
      } catch (e3) {
        logger46.debug("检查更新失败", e3);
        res = { at: Date.now(), current: VERSION, latest: null, hasUpdate: false, error: String(e3?.message ?? e3) };
      }
      try {
        const s3 = sys2();
        if (res.error) {
          s3.updateCheckFailures = (Number(PlainSettings.plugins.Settings?.updateCheckFailures) || 0) + 1;
          s3.lastUpdateFailedAt = res.at;
        } else {
          s3.lastUpdateCheck = res.at;
          if (PlainSettings.plugins.Settings?.updateCheckFailures) s3.updateCheckFailures = 0;
        }
      } catch {
      }
      state2.last = res;
      return res;
    })();
    inflight2.finally(() => {
      inflight2 = null;
      state2.checking = false;
      emit9();
    });
    return inflight2;
  }
  function installUpdate() {
    if (!UPDATE_INFO?.download) return false;
    const url = `${UPDATE_INFO.download}${UPDATE_INFO.download.includes("?") ? "&" : "?"}t=${Date.now()}`;
    W3.open(url, "_blank", "noopener");
    return true;
  }
  function noteRunningVersion() {
    const plain = PlainSettings.plugins.Settings ??= {};
    const prev = typeof plain.lastVersion === "string" ? plain.lastVersion : null;
    if (prev !== VERSION) sys2().lastVersion = VERSION;
    if (!prev || compareVersions(VERSION, prev) <= 0) return null;
    const entries5 = CHANGELOG.filter((e3) => compareVersions(e3.version, prev) > 0 && compareVersions(e3.version, VERSION) <= 0);
    return { from: prev, to: VERSION, entries: entries5 };
  }
  async function maybeAutoCheck(onUpdate, { every: every2 = DAY } = {}) {
    if (!canUpdate()) return null;
    const plain = PlainSettings.plugins.Settings ?? {};
    if (plain.autoCheckUpdates === false) return null;
    const fails = Number(plain.updateCheckFailures) || 0;
    if (fails > 0) {
      const wait = Math.min(every2, RETRY_AFTER[Math.min(fails, RETRY_AFTER.length) - 1]);
      if (Date.now() - (Number(plain.lastUpdateFailedAt) || 0) < wait) return null;
    } else if (Date.now() - (Number(plain.lastUpdateCheck) || 0) < every2) return null;
    const res = await checkForUpdate();
    if (res?.hasUpdate) onUpdate?.(res);
    return res;
  }

  // .build-deps/UserscriptPP/core/settings/UpdatesTab.js
  var when = (t3) => t3 ? new Date(t3).toLocaleString() : "never";
  function ChangelogList({ entries: entries5 = CHANGELOG, current: current5 = VERSION }) {
    if (!entries5.length) return h("div", { className: "uspp-bloom-empty" }, "No changelog in this build.");
    return h("div", { className: "uspp-bloom-changelog" }, entries5.map((e3) => h(
      "div",
      { key: e3.version, className: "uspp-bloom-section", "data-uspp-bloom-changelog-version": e3.version },
      h(
        "div",
        { className: "uspp-bloom-row-title" },
        `v${e3.version}`,
        e3.date && h("span", { className: "uspp-bloom-muted uspp-bloom-small" }, ` · ${e3.date}`),
        compareVersions(e3.version, current5) === 0 && h("span", { className: "uspp-bloom-muted uspp-bloom-small" }, " · installed")
      ),
      e3.notes.length > 0 && h("ul", { className: "uspp-bloom-changelog-notes" }, e3.notes.map((n2, i3) => h("li", { key: i3 }, n2)))
    )));
  }
  function openChangelog({ entries: entries5 = CHANGELOG, title = "What's new" } = {}) {
    const key = "uspp-bloom-changelog";
    openModal(() => h(ModalCard, { title, subtitle: `Installed: v${VERSION}`, width: 560, onClose: () => closeModal(key) }, h(ChangelogList, { entries: entries5 })), { modalKey: key });
    return key;
  }
  var AUTO_PATH = "plugins.Settings.autoCheckUpdates";
  var subscribeAuto = (fn2) => {
    SettingsStore.addChangeListener(AUTO_PATH, fn2);
    return () => SettingsStore.removeChangeListener(AUTO_PATH, fn2);
  };
  function UpdatesTab() {
    useSubscription(subscribeUpdates);
    useSubscription(subscribeAuto);
    const last3 = lastCheck();
    const checking = isChecking();
    const plain = PlainSettings.plugins.Settings ?? {};
    const auto = plain.autoCheckUpdates !== false;
    let status = null;
    if (!canUpdate()) status = "This build has no update address; your script manager handles updates.";
    else if (checking) status = "Checking…";
    else if (last3?.error) status = `Couldn't check for updates: ${last3.error}`;
    else if (last3?.hasUpdate) status = `v${last3.latest} is available.`;
    else if (last3) status = "You're on the latest version.";
    return h(
      "div",
      { className: "uspp-bloom-page", "data-uspp-bloom-page": "updates" },
      h(
        "div",
        { className: "uspp-bloom-section" },
        h(
          Row,
          { title: `Installed: v${VERSION}`, description: `${BUILD_TYPE} build · last checked ${when(last3?.at ?? plain.lastUpdateCheck)}` },
          canUpdate() && h(Button, { size: "sm", disabled: checking, onClick: () => checkForUpdate() }, "Check now")
        ),
        status && h("div", { className: "uspp-bloom-muted uspp-bloom-small", "data-uspp-bloom-update-status": "" }, status),
        last3?.hasUpdate && h(Button, { variant: "primary", onClick: () => installUpdate() }, `Update to v${last3.latest}`),
        canUpdate() && h(
          Row,
          { title: "Check for updates automatically", description: "Once a day, and notify when a new version is out." },
          h(Switch, { checked: auto, label: "Check for updates automatically", onChange: (v3) => {
            Settings.plugins.Settings.autoCheckUpdates = v3;
          } })
        )
      ),
      h("h3", { className: "uspp-bloom-row-title", style: { margin: "16px 0 8px" } }, "Changelog"),
      h(ChangelogList, {})
    );
  }

  // .build-deps/UserscriptPP/core/settings/BackupTab.js
  var list = (names) => names.length > 6 ? `${names.slice(0, 6).join(", ")} and ${names.length - 6} more` : names.join(", ");
  var invalidText = (inv) => inv.map((x4) => x4.key === "*" ? x4.plugin : `${x4.plugin}.${x4.key} (${x4.reason})`);
  var reloadList = () => [...pendingReload].join(", ") || "Some plugins";
  async function runUndoImport() {
    const reload = await undoImport();
    if (reload === null) {
      showToast("There is no import to undo.", ToastType.INFO);
      return false;
    }
    showToast("Import undone. Your previous settings are back.", ToastType.SUCCESS);
    if (reload && await confirmDialog({ title: "Reload required", body: `${reloadList()} ${pendingReload.size === 1 ? "needs" : "need"} a page reload to apply the restored settings.`, confirmText: "Reload", cancelText: "Later" })) location.reload();
    return true;
  }
  async function runImport() {
    const text = await pickJsonFile();
    if (text == null) return false;
    let parsed;
    try {
      parsed = parseBackup(text);
    } catch (e3) {
      showToast(e3.message, ToastType.ERROR);
      return false;
    }
    const s3 = parsed.summary;
    const pv = previewImport(parsed.settings);
    const ok = await confirmDialog({
      title: "Import settings?",
      body: h(
        "div",
        { "data-uspp-bloom-import-preview": "" },
        h("p", null, `This replaces all current ${SCRIPT_NAME} settings with the file's: ${s3.plugins} plugins (${s3.enabled} enabled), ${s3.themes} themes in ${s3.sites} site${s3.sites === 1 ? "" : "s"}${s3.dataPlugins ? `, and stored data for ${s3.dataPlugins} plugin${s3.dataPlugins === 1 ? "" : "s"}` : ""}${s3.exportedAt ? `, exported ${s3.exportedAt.slice(0, 10)}` : ""}.`),
        pv.turnOn.length > 0 && h("p", null, `Turns on: ${list(pv.turnOn)}.`),
        pv.turnOff.length > 0 && h("p", null, `Turns off: ${list(pv.turnOff)}.`),
        pv.changed > 0 && h("p", null, `Changes ${pv.changed} plugin setting${pv.changed === 1 ? "" : "s"}.`),
        pv.invalid.length > 0 && h("p", null, `Skips ${pv.invalid.length} invalid value${pv.invalid.length === 1 ? "" : "s"}, which keep their defaults: ${list(invalidText(pv.invalid))}.`),
        h("p", null, "You can undo the import afterwards.")
      ),
      confirmText: "Import",
      danger: true
    });
    if (!ok) return false;
    const reload = await importSettings(parsed.settings, { data: parsed.data });
    const skipped = lastImportInvalid().length;
    showNotice2({
      message: `Settings imported${skipped ? ` (${skipped} invalid value${skipped === 1 ? "" : "s"} skipped)` : ""}.`,
      type: "SUCCESS",
      duration: 2e4,
      action: { label: "Undo", onClick: () => {
        runUndoImport();
      } }
    });
    if (reload && await confirmDialog({ title: "Reload required", body: `${reloadList()} ${pendingReload.size === 1 ? "needs" : "need"} a page reload to apply the imported settings.`, confirmText: "Reload", cancelText: "Later" })) location.reload();
    return true;
  }
  function UndoRow() {
    const [last3, setLast] = useState(null);
    useEffect(() => {
      let live2 = true;
      lastImport().then((v3) => {
        if (live2) setLast(v3);
      });
      return () => {
        live2 = false;
      };
    }, []);
    if (!last3) return null;
    return h(
      Row,
      { title: "Undo last import", description: `Restores the settings you had before the import on ${new Date(last3.at).toLocaleString()}.` },
      h(Button, { onClick: async () => {
        if (await runUndoImport()) setLast(null);
      } }, "Undo import")
    );
  }
  function BackupTab() {
    const [secrets, setSecrets] = useState(false);
    const [withData, setWithData] = useState(false);
    const doExport = async () => downloadJson(withData ? await exportSettingsWithData({ includeSensitive: secrets }) : exportSettings({ includeSensitive: secrets }), backupFilename());
    return h(
      "div",
      { className: "uspp-bloom-page", "data-uspp-bloom-page": "backup" },
      h(
        "div",
        { className: "uspp-bloom-section" },
        h(
          Row,
          { title: "Export settings", description: `Saves all ${SCRIPT_NAME} settings, for every site, to a JSON file.` },
          h(Button, { onClick: () => {
            doExport();
          } }, "Export")
        ),
        h(
          Row,
          { title: "Include sensitive values", description: "Plugin settings marked sensitive (such as keys) are left out unless this is on." },
          h(Switch, { checked: secrets, label: "Include sensitive values", onChange: setSecrets })
        ),
        h(
          Row,
          { title: "Include plugin data", description: "Also saves data plugins keep outside their settings, such as caches and history. Can make the file large." },
          h(Switch, { checked: withData, label: "Include plugin data", onChange: setWithData })
        )
      ),
      h(
        "div",
        { className: "uspp-bloom-section" },
        h(
          Row,
          { title: "Import settings", description: "Replaces all current settings with a file you exported before. You'll be asked to confirm." },
          h(Button, { onClick: () => {
            runImport();
          } }, "Import")
        ),
        h(UndoRow, null)
      )
    );
  }

  // .build-deps/UserscriptPP/core/settings/index.js
  var NAME2 = "Settings";
  var MENU_COMMAND_ID = "uspp-bloom-settings";
  var MENU_SEARCH_ID = "uspp-bloom-search";
  var MENU_SAFE_ID = "uspp-bloom-safe-reload";
  async function reportIssue() {
    if (!SUPPORT_URL) return false;
    const text = collectDiagnostics();
    const target2 = reportIssueTarget(SUPPORT_URL, text);
    if (target2.copied) {
      const ok = await copyToClipboard2(text);
      if (ok !== false) showToast(target2.truncated ? "Full diagnostic info copied: paste it into the issue." : "Diagnostic info copied: paste it into your report.", "SUCCESS");
    }
    try {
      W3.open(target2.url, "_blank", "noopener");
    } catch {
      return false;
    }
    return true;
  }
  async function copyDiagnostics() {
    const ok = await copyToClipboard2(collectDiagnostics());
    showToast(ok === false ? "Couldn't copy diagnostic info." : "Diagnostic info copied.", ok === false ? "ERROR" : "SUCCESS");
    return ok;
  }
  var settings27 = definePluginSettings2({
    showSiteEntry: {
      type: OptionType2.BOOLEAN,
      default: true,
      description: "Show this script's entry in the site's own menus and settings.",
      // 只有声明了 settingsHost 的站点才有站点入口
      get hidden() {
        return !getSite().settingsHost;
      }
    },
    floatingPosition: {
      type: OptionType2.SELECT,
      description: "Where floating buttons from plugins appear.",
      options: [
        { label: "Bottom right", value: "bottom-right", default: true },
        { label: "Bottom left", value: "bottom-left" },
        { label: "Top right", value: "top-right" },
        { label: "Top left", value: "top-left" }
      ]
    },
    debugLogs: {
      type: OptionType2.BOOLEAN,
      default: false,
      description: "Print debug logs to the browser console (useful when reporting a problem).",
      onChange: (v3) => setDebugLogs(v3)
    }
  });
  async function checkNow() {
    const r3 = await checkForUpdate();
    if (r3?.error) showToast(`Couldn't check for updates: ${r3.error}`, "ERROR");
    else if (r3?.hasUpdate) announceUpdate(r3);
    else showToast(`${SCRIPT_NAME} is up to date (v${r3?.current}).`, "SUCCESS");
    return r3;
  }
  var announceUpdate = (r3) => notify3({ title: `${SCRIPT_NAME} v${r3.latest} is available`, body: `You have v${r3.current}. Click to update.`, type: "info", duration: 15e3, onClick: () => installUpdate() });
  function afterStart() {
    const changed = noteRunningVersion();
    if (changed) notify3({
      title: `${SCRIPT_NAME} updated to v${changed.to}`,
      body: changed.entries.length ? `${changed.entries.flatMap((e3) => e3.notes).slice(0, 2).join(" · ")}${changed.entries.flatMap((e3) => e3.notes).length > 2 ? " …" : ""} — click for details.` : `Updated from v${changed.from}.`,
      type: "success",
      duration: 12e3,
      onClick: changed.entries.length ? () => openChangelog({ entries: changed.entries, title: `What's new since v${changed.from}` }) : void 0
    });
    maybeAutoCheck(announceUpdate).catch(() => {
    });
  }
  var FLOATING_ENTRY_ID2 = "uspp.settingsEntry";
  function addFloatingEntry() {
    if (GM2.menu) return;
    addSlotItem("floating", FLOATING_ENTRY_ID2, { label: `${SCRIPT_NAME} settings`, icon: SlidersIcon, order: -1e3, onSelect: () => openSettings() });
  }
  var openSettings = () => {
  };
  function setSettingsOpener(fn2) {
    openSettings = fn2;
  }
  var settings_default2 = definePlugin2({
    name: NAME2,
    description: "Userscript++ settings panel and menu command, and loads themes and Quick CSS.",
    authors: ["Userscript++"],
    required: true,
    site: "*",
    settings: settings27,
    commands: [
      { id: "uspp.palette", name: "Search commands, plugins and settings", keywords: ["palette", "find"], defaultKey: "Alt+Shift+P", run: () => openPalette() },
      { id: "uspp.settings", name: "Open settings", keywords: ["preferences", "options"], run: () => openSettings() },
      { id: "uspp.safeReload", name: "Reload in safe mode", description: "Reload with only required plugins, no themes and no Quick CSS.", keywords: ["crash", "broken"], run: () => reloadInSafeMode() },
      { id: "uspp.checkUpdates", name: "Check for updates", keywords: ["update", "version", "upgrade"], when: () => canUpdate(), run: () => checkNow() },
      { id: "uspp.changelog", name: "Show changelog", keywords: ["what's new", "release notes", "version"], run: () => openChangelog() },
      { id: "uspp.reportIssue", name: "Report a problem", description: "Open the issue page with diagnostic info filled in. Nothing is sent until you submit it.", keywords: ["bug", "issue", "support", "feedback"], when: () => !!SUPPORT_URL, run: () => reportIssue() },
      { id: "uspp.undoImport", name: "Undo last import", description: "Restore the settings you had before the last backup import.", keywords: ["backup", "restore", "revert"], when: () => canUndoImport(), run: () => runUndoImport() },
      { id: "uspp.diagnostics", name: "Copy diagnostic info", description: "Versions, enabled plugins, patch status and recent errors, for bug reports.", keywords: ["debug", "support", "report"], run: () => copyDiagnostics() }
    ],
    start() {
      migratePluginSetting(NAME2, "showSiteEntry", "showMenu");
      setDebugLogs(settings27.store.debugLogs);
      lastImport().catch(() => {
      });
      if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", afterStart, { once: true });
      else setTimeout(afterStart, 0);
      if (isSafeMode()) {
        addSlotItem("menuCommand", MENU_COMMAND_ID, { label: `${SCRIPT_NAME} settings`, order: -1e3, onSelect: () => openSettings() });
        addSlotItem("menuCommand", MENU_SEARCH_ID, { label: `${SCRIPT_NAME}: search…`, order: -999, onSelect: () => openPalette() });
        addFloatingEntry();
        return;
      }
      applyQuickCss();
      if (isThemesEnabled()) applyAllThemes();
      let queued = false;
      this._apply = () => {
        if (queued) return;
        queued = true;
        queueMicrotask(() => {
          queued = false;
          applyQuickCss();
          applyAllThemes();
        });
      };
      for (const k4 of [SITES_PATH, "plugins.Settings.themesEnabled", "plugins.Settings.onlineThemesEnabled"]) SettingsStore.addPrefixChangeListener(k4, this._apply);
      addSlotItem("menuCommand", MENU_COMMAND_ID, { label: `${SCRIPT_NAME} settings`, order: -1e3, onSelect: () => openSettings() });
      addSlotItem("menuCommand", MENU_SEARCH_ID, { label: `${SCRIPT_NAME}: search…`, order: -999, onSelect: () => openPalette() });
      addSlotItem("menuCommand", MENU_SAFE_ID, { label: `${SCRIPT_NAME}: reload in safe mode`, order: -998, onSelect: () => reloadInSafeMode() });
      addFloatingEntry();
    },
    stop() {
      if (this._apply) for (const k4 of [SITES_PATH, "plugins.Settings.themesEnabled", "plugins.Settings.onlineThemesEnabled"]) SettingsStore.removePrefixChangeListener(k4, this._apply);
      for (const id of [MENU_COMMAND_ID, MENU_SEARCH_ID, MENU_SAFE_ID]) removeSlotItem("menuCommand", id);
      removeSlotItem("floating", FLOATING_ENTRY_ID2);
    }
  });

  // .build-deps/UserscriptPP/core/settings/PluginPreview.js
  var SLOT_LABELS = {
    toolbar: "Toolbar button",
    menuCommand: "Script menu command",
    floating: "Floating button",
    chatBar: "Composer button",
    conversationMenu: "Conversation menu item",
    messageMenu: "Message menu item",
    userMenu: "Avatar menu item",
    "settings.pluginActions": "Plugin card button"
  };
  var toSrc = (s3) => typeof s3 === "string" && /^\s*<svg[\s>]/i.test(s3) ? "data:image/svg+xml;charset=utf-8," + encodeURIComponent(s3.trim()) : s3;
  function normalize(v3) {
    if (v3 == null || v3 === false) return [];
    if (Array.isArray(v3)) return v3.flatMap(normalize);
    if (typeof v3 === "function") return [{ component: v3 }];
    if (typeof v3 === "string") return v3.trim() ? [{ src: v3 }] : [];
    if (typeof v3 === "object" && (v3.component || v3.src || v3.before || v3.after)) return [v3];
    return [];
  }
  var declaredPreviews = (p3) => {
    try {
      return normalize(p3.preview);
    } catch {
      return [];
    }
  };
  function slotSummary(p3) {
    let slots2 = {};
    try {
      slots2 = pluginSlots(p3);
    } catch {
      slots2 = p3.slots || {};
    }
    const out = [];
    for (const [slot, v3] of Object.entries(slots2 || {})) {
      for (const def of [].concat(v3)) {
        if (!def || typeof def !== "object") continue;
        const label = typeof def.label === "string" ? def.label : typeof def.tooltip === "string" ? def.tooltip : typeof def["aria-label"] === "string" ? def["aria-label"] : def.id ?? p3.name;
        out.push({ slot, label, icon: def.icon });
      }
    }
    return out;
  }
  function hasPreview(p3) {
    if (p3.preview === false) return false;
    return declaredPreviews(p3).length > 0 || slotSummary(p3).length > 0;
  }
  var failed = () => h("div", { className: "uspp-bloom-muted uspp-bloom-small uspp-bloom-preview-empty" }, "Preview failed to render.");
  function Img({ src, alt }) {
    const [bad, setBad] = useState(false);
    if (bad) return h("div", { className: "uspp-bloom-muted uspp-bloom-small uspp-bloom-preview-empty" }, "Image could not be loaded.");
    return h("img", { className: "uspp-bloom-preview-img", src: toSrc(src), alt: alt || "", loading: "lazy", draggable: false, onError: () => setBad(true) });
  }
  function Frame({ item, plugin }) {
    if (item.component) {
      const ctx = { plugin, settings: Settings.plugins[plugin.name], enabled: isPluginEnabled2(plugin.name) };
      return h("div", { className: "uspp-bloom-preview-live" }, h(ErrorBoundary, { fallback: failed(), label: `preview:${plugin.name}` }, h(item.component, ctx)));
    }
    if (item.before || item.after) {
      return h("div", { className: "uspp-bloom-preview-compare" }, [["Before", item.before], ["After", item.after]].filter(([, s3]) => s3).map(([label, s3]) => h("figure", { key: label }, h(Img, { src: s3, alt: `${plugin.name} ${label.toLowerCase()}` }), h("figcaption", null, label))));
    }
    return h(Img, { src: item.src, alt: item.alt || plugin.name });
  }
  function SlotSummary({ items: items2 }) {
    return h(
      "div",
      { className: "uspp-bloom-preview-live uspp-bloom-preview-slots" },
      h("div", { className: "uspp-bloom-muted uspp-bloom-small" }, "Adds to the page:"),
      items2.map((it, i3) => h(
        "div",
        { key: i3, className: "uspp-bloom-preview-slot" },
        h(
          "span",
          { className: "uspp-bloom-preview-chip" },
          typeof it.icon === "function" ? h(ErrorBoundary, { fallback: null }, h(it.icon, { size: 4 })) : null,
          String(it.label)
        ),
        h("span", { className: "uspp-bloom-muted uspp-bloom-small" }, SLOT_LABELS[it.slot] ?? humanizeKey(it.slot))
      ))
    );
  }
  function PluginPreview({ plugin }) {
    const [idx, setIdx] = useState(0);
    if (plugin.preview === false) return null;
    const items2 = declaredPreviews(plugin);
    const summary = items2.length ? [] : slotSummary(plugin);
    if (!items2.length && !summary.length) return null;
    const n2 = items2.length;
    const i3 = n2 ? Math.min(idx, n2 - 1) : 0;
    const item = items2[i3];
    return h(
      "section",
      { className: "uspp-bloom-preview", "data-uspp-bloom-preview": plugin.name, "aria-label": "Preview" },
      h(
        "div",
        { className: "uspp-bloom-preview-head" },
        h("span", { className: "uspp-bloom-preview-title" }, "Preview"),
        n2 > 1 && h(
          "div",
          { className: "uspp-bloom-preview-nav" },
          h(
            "button",
            { type: "button", className: "uspp-bloom-btn uspp-bloom-btn-icon", "aria-label": "Previous preview", onClick: () => setIdx((i3 - 1 + n2) % n2) },
            h(ChevronRightIcon, { size: 4, style: { transform: "rotate(180deg)" } })
          ),
          h("span", { className: "uspp-bloom-muted uspp-bloom-small" }, `${i3 + 1} / ${n2}`),
          h(
            "button",
            { type: "button", className: "uspp-bloom-btn uspp-bloom-btn-icon", "aria-label": "Next preview", onClick: () => setIdx((i3 + 1) % n2) },
            h(ChevronRightIcon, { size: 4 })
          )
        )
      ),
      item ? h(Frame, { key: i3, item, plugin }) : h(SlotSummary, { items: summary }),
      item?.caption && h("div", { className: "uspp-bloom-muted uspp-bloom-small uspp-bloom-preview-caption" }, item.caption)
    );
  }

  // .build-deps/UserscriptPP/core/settings/PluginModal.js
  function usePluginSettings(name) {
    const force = useForceUpdate();
    useEffect(() => {
      const prefix = `plugins.${name}.`;
      const fn2 = () => force();
      SettingsStore.addPrefixChangeListener(prefix, fn2);
      return () => SettingsStore.removePrefixChangeListener(prefix, fn2);
    }, [name]);
  }
  function NumberInput({ value, onCommit, bigint }) {
    const shown4 = value == null ? "" : String(value);
    const [text, setText2] = useState(shown4);
    const focused = useRef(false);
    useEffect(() => {
      if (!focused.current) setText2(shown4);
    }, [shown4]);
    return h(Input, {
      type: "text",
      inputMode: bigint ? "numeric" : "decimal",
      value: text,
      onFocus: () => {
        focused.current = true;
      },
      onBlur: () => {
        focused.current = false;
        setText2(shown4);
      },
      onChange: (e3) => {
        const raw2 = e3.target.value;
        setText2(raw2);
        const t3 = raw2.trim();
        if (bigint) {
          if (t3 === "") return onCommit(0n);
          try {
            onCommit(BigInt(t3));
          } catch {
          }
        } else if (t3 !== "" && !isNaN(Number(t3))) {
          onCommit(Number(t3));
        }
      }
    });
  }
  function TextInput({ value, onCommit, multiline, setting }) {
    const shown4 = value ?? "";
    const [text, setText2] = useState(shown4);
    const focused = useRef(false);
    useEffect(() => {
      if (!focused.current) setText2(shown4);
    }, [shown4]);
    const props = {
      value: text,
      placeholder: setting.placeholder,
      onFocus: () => {
        focused.current = true;
      },
      onBlur: () => {
        focused.current = false;
      },
      onChange: (e3) => {
        setText2(e3.target.value);
        onCommit(e3.target.value);
      }
    };
    return multiline ? h(Textarea, { rows: setting.rows ?? 4, ...props, ...setting.componentProps || {} }) : h(Input, { type: "text", ...props });
  }
  function checkOf(plugin, key) {
    return plugin.settings?.checks?.[key] ?? null;
  }
  function isDisabled(check4) {
    try {
      return !!check4?.disabled?.();
    } catch {
      return false;
    }
  }
  function validate(check4, v3) {
    if (typeof check4?.isValid !== "function") return null;
    let r3;
    try {
      r3 = check4.isValid(v3);
    } catch (e3) {
      return e3?.message || "Invalid value.";
    }
    if (r3 === true || r3 === void 0 || r3 === null) return null;
    return typeof r3 === "string" && r3 ? r3 : "Invalid value.";
  }
  function SettingControl({ plugin, keyName: keyName2, setting, onRestartChange }) {
    const store = Settings.plugins[plugin.name];
    const value = store[keyName2];
    const check4 = checkOf(plugin, keyName2);
    const disabled = isDisabled(check4);
    const [error, setError] = useState(null);
    const set = (v3) => {
      const err2 = validate(check4, v3);
      setError(err2);
      if (err2) return false;
      const before = PlainSettings.plugins[plugin.name]?.[keyName2];
      store[keyName2] = v3;
      try {
        setting.onChange?.(v3);
      } catch (e3) {
        console.error("[Userscript++] 设置 onChange 出错", e3);
      }
      if (setting.restartNeeded) onRestartChange?.(plugin.name, keyName2, before, v3);
      return true;
    };
    const title = humanizeKey(keyName2);
    const desc = setting.description && h("div", { className: "uspp-bloom-muted uspp-bloom-small" }, setting.description);
    const err = error && h("div", { className: "uspp-bloom-setting-error", role: "alert" }, error);
    const wrap2 = (control) => h("fieldset", { className: "uspp-bloom-setting-fieldset", disabled }, control);
    const cls = disabled ? "uspp-bloom-setting uspp-bloom-setting-disabled" : "uspp-bloom-setting";
    const inline = (control) => h(
      "div",
      { className: cls, "data-uspp-bloom-setting": keyName2, "aria-disabled": disabled || void 0 },
      h("div", { className: "uspp-bloom-row" }, h("div", { className: "uspp-bloom-row-text" }, h("div", { className: "uspp-bloom-row-title" }, title), desc), wrap2(control)),
      err
    );
    const stacked = (control) => h(
      "div",
      { className: cls, "data-uspp-bloom-setting": keyName2, "aria-disabled": disabled || void 0 },
      h("div", { className: "uspp-bloom-row-text" }, h("div", { className: "uspp-bloom-row-title" }, title), desc),
      wrap2(control),
      err
    );
    switch (setting.type) {
      case OptionType2.BOOLEAN:
        return inline(h(Switch, { checked: !!value, onChange: set, label: title, disabled }));
      case OptionType2.SELECT:
        return inline(h(Select, { value, options: setting.options || [], onChange: set, label: title }));
      case OptionType2.SLIDER: {
        const min = setting.min ?? 0, max = setting.max ?? 100;
        return stacked(h(
          "div",
          { className: "uspp-bloom-slider-row" },
          h("input", { type: "range", min, max, step: 1, value: Number(value ?? min), onChange: (e3) => set(Number(e3.target.value)), "aria-label": title }),
          h("span", { className: "uspp-bloom-muted", style: { minWidth: 36, textAlign: "right" } }, String(value ?? min))
        ));
      }
      case OptionType2.NUMBER:
        return stacked(h(NumberInput, { value, onCommit: set }));
      case OptionType2.BIGINT:
        return stacked(h(NumberInput, { value, onCommit: set, bigint: true }));
      case OptionType2.STRING:
        return stacked(h(TextInput, { value, onCommit: set, multiline: !!setting.multiline, setting }));
      case OptionType2.COMPONENT: {
        const C4 = setting.component;
        if (!C4) return null;
        return stacked(h(ErrorBoundary, { fallback: null }, h(C4, { setValue: set, setting, option: setting, value })));
      }
      default:
        return null;
    }
  }
  function PluginModal({ plugin, onClose, onRestartChange }) {
    usePluginSettings(plugin.name);
    const visible2 = getVisibleSettings(plugin);
    const reset = async () => {
      const ok = await confirmDialog({ title: "Reset settings", body: "Reset this plugin's settings to defaults? This cannot be undone.", confirmText: "Reset", danger: true });
      if (!ok) return;
      const store = Settings.plugins[plugin.name];
      for (const [key, s3] of visible2) {
        const before = PlainSettings.plugins[plugin.name]?.[key];
        delete store[key];
        const after = store[key];
        try {
          s3.onChange?.(after);
        } catch {
        }
        if (s3.restartNeeded) onRestartChange?.(plugin.name, key, before, after);
      }
    };
    return h(
      ModalCard,
      {
        title: plugin.name,
        subtitle: plugin.description,
        onClose,
        footer: visible2.length ? h(Button, { variant: "danger", onClick: reset }, "Reset") : null
      },
      h("div", { className: "uspp-bloom-muted uspp-bloom-small", style: { marginBottom: 8 } }, "Authors: ", (plugin.authors || []).join(", ") || "Unknown"),
      plugin.about && h("div", { className: "uspp-bloom-plugin-about" }, h(ErrorBoundary, { fallback: null }, h(plugin.about, { plugin }))),
      h(ErrorBoundary, { fallback: null }, h(PluginPreview, { plugin })),
      visible2.length ? visible2.map(([key, s3]) => h(ErrorBoundary, { key, fallback: null }, h(SettingControl, { plugin, keyName: key, setting: s3, onRestartChange }))) : !hasPreview(plugin) && !plugin.about && h("div", { className: "uspp-bloom-empty" }, "No configurable settings.")
    );
  }

  // .build-deps/UserscriptPP/core/settings/toggle.js
  var userDependents = (name) => dependentsOf(name).filter((n2) => !isEnabledAsDependency(n2));
  async function turnOffPlugin(name, onToggled = () => {
  }) {
    if (userDependents(name).length) {
      const needs = userDependents(name);
      const ok = await confirmDialog({ title: `Turn off ${name}?`, body: `${needs.join(", ")} ${needs.length === 1 ? "needs" : "need"} it. Turn ${needs.length === 1 ? "it" : "them"} off too?`, confirmText: "Turn off all", danger: true });
      if (!ok) return false;
      for (const n2 of userDependents(name)) onToggled(plugins2[n2], setPluginEnabled2(n2, false));
    }
    onToggled(plugins2[name], setPluginEnabled2(name, false));
    return true;
  }

  // .build-deps/UserscriptPP/core/settings/BaseCard.js
  function BaseCard({ className, attrs, name, icon: icon2, badges, description, controls, footer }) {
    return h(
      "div",
      { ...attrs, className: classes2("uspp-bloom-card", className) },
      h(
        "div",
        { className: "uspp-bloom-card-body" },
        h(
          "div",
          { className: "uspp-bloom-card-head" },
          h(
            "div",
            { className: "uspp-bloom-card-title" },
            icon2 != null && h("span", { className: "uspp-bloom-card-icon" }, icon2),
            h("span", { className: "uspp-bloom-card-name", title: name }, name),
            badges
          ),
          h("div", { className: "uspp-bloom-card-controls" }, controls)
        ),
        description && h("div", { className: "uspp-bloom-card-desc", title: description }, description)
      ),
      h("div", { className: "uspp-bloom-card-sep" }),
      h("div", { className: "uspp-bloom-card-foot" }, footer)
    );
  }

  // .build-deps/UserscriptPP/core/settings/site-label.js
  var siteLabel = () => isGeneric() ? location.hostname || "this site" : getSite().name;
  var pluginSiteLabel = (p3) => p3.site === "*" ? "All sites" : getSiteById(p3.site)?.name ?? p3.site;

  // .build-deps/UserscriptPP/core/settings/shared.js
  var TAB_IDS = { plugins: "uspp_bloom_plugins_tab", themes: "uspp_bloom_themes_tab", quickCss: "uspp_bloom_quickcss_tab", backup: "uspp_bloom_backup_tab", keybinds: "uspp_bloom_keybinds_tab", notifications: "uspp_bloom_notifications_tab", updates: "uspp_bloom_updates_tab" };
  var sys3 = () => Settings.plugins.Settings;
  var sysPlain = () => PlainSettings.plugins.Settings ??= {};
  function listSetting2(key) {
    const v3 = sysPlain()[key];
    return Array.isArray(v3) ? v3.slice() : [];
  }

  // .build-deps/UserscriptPP/core/settings/PluginsTab.js
  var SLOW_START_MS = 10;
  var TAGS = [
    ["composer", "Composer"],
    ["messages", "Messages"],
    ["chats", "Chats"],
    ["media", "Media"],
    ["navigation", "Navigation"],
    ["notifications", "Notifications"],
    ["appearance", "Appearance"],
    ["declutter", "Declutter"],
    ["privacy", "Privacy"],
    ["developer", "Developer"]
  ];
  var DAY2 = 864e5;
  var MULTI_SITE = (typeof define_USPP_SITES_default !== "undefined" ? define_USPP_SITES_default : []).length > 1;
  function visiblePlugins2() {
    return Object.values(plugins2).filter((p3) => !p3.hidden && !(p3.chromiumOnly && !isChromium()));
  }
  function useLive() {
    const force = useForceUpdate();
    useEffect(() => {
      const offs = [Events.PLUGIN_TOGGLE, Events.PLUGIN_PIN, Events.PLUGIN_STAR, Events.PLUGIN_PHASE].map((e3) => subscribe(e3, () => force()));
      const fn2 = () => force();
      SettingsStore.addPrefixChangeListener("plugins.", fn2);
      const offSlot = onSlotChange("settings.pluginActions", fn2);
      return () => {
        offs.forEach((o3) => o3());
        offSlot();
        SettingsStore.removePrefixChangeListener("plugins.", fn2);
      };
    }, []);
  }
  function useReloadTracker() {
    const ref = useRef({ dismissed: false, prompting: false });
    const [, setTick] = useState(0);
    const t3 = ref.current;
    useEffect(() => subscribe(Events.RELOAD_NEEDED, () => {
      if (!pendingReload.size) t3.dismissed = false;
      setTick((x4) => x4 + 1);
    }), []);
    const prompt = async () => {
      setTick((x4) => x4 + 1);
      if (!pendingReload.size) {
        t3.dismissed = false;
        return;
      }
      if (t3.dismissed || t3.prompting) return;
      t3.prompting = true;
      let ok = false;
      try {
        ok = await confirmDialog({ title: "Reload required", body: `${[...pendingReload].join(", ")} ${pendingReload.size === 1 ? "changes" : "change"} the site's code or ${pendingReload.size === 1 ? "needs" : "need"} a fresh start, so reload the page to apply.`, confirmText: "Reload", cancelText: "Later" });
      } finally {
        t3.prompting = false;
      }
      if (ok) location.reload();
      else {
        t3.dismissed = true;
        setTick((x4) => x4 + 1);
      }
    };
    return {
      get showBanner() {
        return t3.dismissed && pendingReload.size > 0;
      },
      // need:这次切换新增了要刷新的插件(含连带的依赖)
      onToggled: (p3, need) => {
        if (need || pendingReload.has(p3.name)) prompt();
        else setTick((x4) => x4 + 1);
      },
      onSettingRestart: (name, key, before) => {
        noteRestartSetting(name, key, before);
        if (pendingReload.has(name)) prompt();
        else setTick((x4) => x4 + 1);
      }
    };
  }
  function blockedText(st) {
    const d3 = st.detail ?? "a plugin it needs";
    switch (st.reason) {
      case "depWaiting":
        return `Waiting for ${d3} to start`;
      case "depReload":
        return `${d3} needs a page reload first`;
      case "depSafeMode":
        return `${d3} doesn't run in safe mode`;
      case "depMissing":
        return `${d3} isn't available on this site`;
      case "depCycle":
        return `Circular dependency on ${d3}`;
      case "depDisabled":
        return `${d3} is disabled by a debug switch`;
      default:
        return null;
    }
  }
  function Badges({ p: p3 }) {
    const out = [];
    const failed2 = !p3.started && !!p3.startError;
    const icon2 = (key, tip, Icon, cls) => h(Tooltip, { key, content: tip }, h("span", { className: classes2("uspp-bloom-icon-badge", cls) }, h(Icon, { size: 3.5 })));
    if (failed2) out.push(icon2("fail", "This plugin failed to start", WarningIcon, "uspp-bloom-warn"));
    if (pendingReload.has(p3.name)) out.push(icon2("reload", "Its settings changed after this page started; reload the page to apply them", WarningIcon));
    if (p3.required) out.push(icon2("req", `This plugin is required for ${SCRIPT_NAME} to work`, LockIcon));
    if (p3.dev) out.push(icon2("dev", "Development build only", WrenchIcon));
    if (p3.chromiumOnly) out.push(icon2("chr", "Chromium only", ChromiumIcon));
    const seen2 = sys3().knownPlugins?.[p3.name];
    if (seen2 && Date.now() - seen2 < 2 * DAY2) out.push(h("span", { key: "new", className: "uspp-bloom-badge" }, "New"));
    return out;
  }
  var subscribeErrors = (fn2) => {
    const a3 = onPluginError(fn2), b3 = onPluginTripped(fn2);
    return () => {
      a3();
      b3();
    };
  };
  function PluginCard({ p: p3, tracker }) {
    useSubscription(subscribeErrors);
    const errs = pluginErrorsOf(p3.name);
    const enabled = isPluginEnabled2(p3.name);
    const starred = listSetting2("starredPlugins").includes(p3.name);
    const pinned2 = listSetting2("pinnedPlugins").includes(p3.name);
    const failed2 = !p3.started && !!p3.startError;
    const byDependency = isEnabledAsDependency(p3.name);
    const status = pluginStatus(p3);
    const phase = status.phase;
    const canRestart = enabled && canRestartPlugin(p3);
    const blockedWhy = phase === "blocked" ? blockedText(status) : null;
    const onToggle = async () => {
      if (isPluginEnabled2(p3.name)) await turnOffPlugin(p3.name, (q4) => tracker.onToggled(q4));
      else tracker.onToggled(p3, setPluginEnabled2(p3.name, true));
    };
    const hasSettings = getVisibleSettings(p3).length > 0;
    const showPreview = hasPreview(p3);
    const Icon = p3.icon || PlugIcon;
    const toggleStar2 = () => {
      const list2 = listSetting2("starredPlugins").filter((n2) => n2 !== p3.name);
      if (!starred) list2.push(p3.name);
      sys3().starredPlugins = list2;
      dispatch(Events.PLUGIN_STAR, { name: p3.name, starred: !starred });
    };
    const togglePin = () => {
      const list2 = listSetting2("pinnedPlugins").filter((n2) => n2 !== p3.name);
      if (!pinned2) list2.unshift(p3.name);
      sys3().pinnedPlugins = list2;
      dispatch(Events.PLUGIN_PIN, { name: p3.name, pinned: !pinned2 });
    };
    const openConfig = () => openModal(({ onClose }) => h(PluginModal, { plugin: p3, onClose, onRestartChange: tracker.onSettingRestart }), { modalKey: `uspp-bloom-plugin-${p3.name}` });
    const btn = (key, icon2, label, onClick5, active5) => h(IconButton, { key, icon: icon2, label, onClick: onClick5, active: active5, size: 3.5, className: "uspp-bloom-card-btn" });
    return h(BaseCard, {
      attrs: { "data-failed": String(failed2), "data-required": String(!!p3.required), "data-uspp-bloom-plugin": p3.name },
      name: p3.name,
      icon: h(ErrorBoundary, { fallback: h(PlugIcon, { size: 3.5 }) }, h(Icon, { size: 3.5 })),
      badges: h(Badges, { p: p3 }),
      description: p3.description,
      controls: [
        h(PluginActions, { key: "actions", p: p3 }),
        btn("star", starred ? StarFillIcon : StarIcon, starred ? "Unstar" : "Star", toggleStar2, starred),
        !p3.required && btn("pin", pinned2 ? PinFillIcon : PinIcon, pinned2 ? "Unpin" : "Pin", togglePin, pinned2),
        hasSettings && h(Tooltip, { key: "cfg", content: "config" }, btn(null, SlidersIcon, "config", openConfig)),
        !canRestart && blockedWhy && h(Tooltip, { key: "blocked", content: blockedWhy }, h("span", { className: "uspp-bloom-badge", "data-uspp-bloom-blocked": p3.name }, "Waiting")),
        canRestart && h(
          Tooltip,
          { key: "restart", content: phase === "blocked" ? `${status.detail ?? "A plugin it needs"} was stopped; restart both` : phase === "failed" ? "Failed to start; try again" : "Turned off on this page after too many errors; start it again" },
          h(Button, { size: "sm", "data-uspp-bloom-restart": p3.name, onClick: () => restartPlugin(p3.name) }, "Restart")
        ),
        p3.required ? h(
          Tooltip,
          { key: "switch", content: `Required for ${SCRIPT_NAME} to work, can't be turned off` },
          h(
            "span",
            { className: "uspp-bloom-switch-lock", "data-uspp-bloom-locked": "true" },
            h(Switch, { checked: true, disabled: true, label: p3.name })
          )
        ) : byDependency ? h(
          Tooltip,
          { key: "switch", content: `Needed by ${dependentsOf(p3.name).join(", ")}` },
          h(
            "span",
            { className: "uspp-bloom-switch-lock", "data-uspp-bloom-locked": "dependency" },
            h(Switch, { checked: true, disabled: true, label: p3.name })
          )
        ) : h(Switch, { key: "switch", checked: enabled, label: p3.name, onChange: onToggle })
      ],
      footer: [
        h("span", { key: "a", className: "uspp-bloom-card-authors" }, (p3.authors || []).join(", ") || " "),
        // 插件声明会访问的外部主机,用户在卡片上就能看到
        Array.isArray(p3.connect) && p3.connect.length > 0 && h("span", { key: "c", className: "uspp-bloom-card-timing", title: `This plugin can send requests to: ${p3.connect.join(", ")}` }, `Connects to ${p3.connect.length > 2 ? `${p3.connect.slice(0, 2).join(", ")} +${p3.connect.length - 2}` : p3.connect.join(", ")}`),
        // 启动较慢(>= 10 ms)的插件在卡片上标出启动耗时,排查页面变卡时一眼能看到
        // 运行期错误(启动之后的回调出错):数量和最近一条;出错太多被停掉时另标出
        errs && h(
          "span",
          { key: "e", className: "uspp-bloom-card-timing", "data-uspp-bloom-plugin-errors": p3.name, "data-error": "true", title: `Last error (${errs.last?.where ?? "?"}): ${errs.last?.message ?? ""}` },
          errs.tripped ? `Turned off after ${errs.count} errors` : `${errs.count} error${errs.count === 1 ? "" : "s"}`
        ),
        p3.started && p3.startMs >= SLOW_START_MS && h("span", { key: "t", className: "uspp-bloom-card-timing", title: "Time this plugin took to start on this page" }, `${p3.startMs} ms`),
        MULTI_SITE && h("span", { key: "s", className: "uspp-bloom-site-badge", "data-uspp-bloom-plugin-site": p3.site ?? "*" }, pluginSiteLabel(p3)),
        showPreview && h(
          "button",
          { key: "p", type: "button", className: "uspp-bloom-card-preview", "aria-label": "Preview", title: "Preview", onClick: openConfig },
          h(EyeIcon, { size: 3.5 }),
          "Preview"
        )
      ]
    });
  }
  function PluginActions({ p: p3 }) {
    const items2 = getSlotItems("settings.pluginActions").filter((d3) => !d3.plugin || d3.plugin === p3.name);
    const ctx = { plugin: p3 };
    return items2.map((d3) => h(
      ErrorBoundary,
      { key: d3.id, fallback: null },
      d3.render ? h(d3.render, ctx) : h("button", {
        type: "button",
        className: "uspp-bloom-btn uspp-bloom-btn-icon " + (d3.className || ""),
        title: d3.tooltip ?? d3.label,
        "aria-label": d3.label ?? d3.id,
        disabled: slotValue(d3.disabled, ctx),
        "data-active": String(slotValue(d3.active, ctx)),
        onClick: () => {
          try {
            (d3.onSelect || d3.onClick)?.(ctx);
          } catch (e3) {
            console.error("[Userscript++] 插件卡片按钮出错", e3);
          }
        }
      }, typeof d3.icon === "function" ? h(d3.icon, { size: 4 }) : d3.icon ?? d3.label)
    ));
  }
  function sortPinned(list2) {
    const pins = listSetting2("pinnedPlugins");
    const pinned2 = pins.map((n2) => list2.find((p3) => p3.name === n2)).filter(Boolean);
    return [...pinned2, ...list2.filter((p3) => !pins.includes(p3.name)).sort((a3, b3) => a3.name.localeCompare(b3.name))];
  }
  function PluginsTab() {
    useLive();
    const tracker = useReloadTracker();
    const [cat, setCat] = useState("favorites");
    const [query2, setQuery] = useState("");
    const [filter2, setFilter] = useState("all");
    const all = visiblePlugins2();
    const hasRecent = all.some((p3) => p3.updatedAt);
    const cats = [["favorites", "Favorites"], ...hasRecent ? [["recent", "Recent"]] : [], ["all", "All"], ...TAGS.filter(([t3]) => all.some((p3) => p3.tags?.includes(t3)))];
    const q4 = query2.trim().toLowerCase();
    const pass = (p3) => (!q4 || `${p3.name} ${p3.description}`.toLowerCase().includes(q4)) && (filter2 === "all" || filter2 === "enabled" === isPluginEnabled2(p3.name));
    let body;
    const grid = (list2) => h("div", { className: "uspp-bloom-grid" }, list2.map((p3) => h(ErrorBoundary, { key: p3.name, fallback: null }, h(PluginCard, { p: p3, tracker }))));
    const empty = (text) => h("div", { className: "uspp-bloom-empty" }, text);
    if (cat === "favorites") {
      const stars = listSetting2("starredPlugins").slice().reverse();
      const list2 = stars.map((n2) => all.find((p3) => p3.name === n2)).filter(Boolean).filter(pass);
      body = list2.length ? grid(list2) : empty(stars.length && q4 ? "No plugins match your search." : "No favorites yet. Star a plugin to see it here.");
    } else if (cat === "recent") {
      const list2 = all.filter((p3) => p3.updatedAt && Date.now() - p3.updatedAt < 7 * DAY2).sort((a3, b3) => b3.updatedAt - a3.updatedAt).filter(pass);
      body = list2.length ? grid(list2) : empty(q4 ? "No plugins match your search." : "No plugins updated in the last 7 days.");
    } else if (cat === "all") {
      const normal = sortPinned(all.filter((p3) => !p3.required)).filter(pass);
      const req = all.filter((p3) => p3.required).sort((a3, b3) => a3.name.localeCompare(b3.name)).filter(pass);
      body = normal.length + req.length === 0 ? empty("No plugins match your search.") : h(
        "div",
        { style: { display: "flex", flexDirection: "column", gap: 10 } },
        normal.length > 0 && grid(normal),
        req.length > 0 && h("div", { className: "uspp-bloom-divider" }, "Required"),
        req.length > 0 && grid(req)
      );
    } else {
      const list2 = sortPinned(all.filter((p3) => p3.tags?.includes(cat))).filter(pass);
      body = list2.length ? grid(list2) : empty("No plugins match your search.");
    }
    return h(
      "div",
      { className: "uspp-bloom-page", "data-uspp-bloom-page": "plugins" },
      tracker.showBanner && h(
        "div",
        { className: "uspp-bloom-banner" },
        h("span", { style: { flex: 1 } }, "Reload the page to apply plugin changes."),
        h(Button, { variant: "primary", size: "sm", onClick: () => location.reload() }, "Reload")
      ),
      h("div", { className: "uspp-bloom-tabs", role: "tablist" }, cats.map(([id, label]) => h("button", {
        key: id,
        type: "button",
        role: "tab",
        className: "uspp-bloom-chip",
        "aria-selected": String(cat === id),
        onClick: () => setCat(id)
      }, label))),
      h(
        "div",
        { className: "uspp-bloom-toolbar" },
        h(Input, { type: "search", placeholder: `Search ${all.length} plugins...`, value: query2, onChange: (e3) => setQuery(e3.target.value) }),
        h(Select, { value: filter2, label: "Filter", onChange: setFilter, options: [{ label: "All", value: "all" }, { label: "Enabled", value: "enabled" }, { label: "Disabled", value: "disabled" }] })
      ),
      body
    );
  }

  // .build-deps/UserscriptPP/core/settings/ThemesTab.js
  function OnlineThemeModal({ onClose }) {
    const [url, setUrl] = useState("");
    const [busy3, setBusy] = useState(false);
    const [error, setError] = useState(null);
    const submit3 = async () => {
      if (busy3) return;
      setBusy(true);
      setError(null);
      try {
        await addTheme(url);
        onClose();
      } catch (e3) {
        setError(e3?.message || String(e3));
        setBusy(false);
      }
    };
    return h(
      ModalCard,
      {
        title: "Add online theme",
        subtitle: "Paste a link to a .css file.",
        onClose,
        width: 480,
        footer: [
          h(Button, { key: "c", onClick: onClose }, "Cancel"),
          h(Button, { key: "i", variant: "primary", onClick: submit3, disabled: busy3 || !url.trim() }, busy3 ? "Importing..." : "Import")
        ]
      },
      h(Input, { autoFocus: true, type: "url", placeholder: "https://example.com/theme.css", value: url, onChange: (e3) => setUrl(e3.target.value), onEnter: submit3, disabled: busy3 }),
      error && h("div", { className: "uspp-bloom-error", role: "alert", style: { marginTop: 8 } }, error)
    );
  }
  function LocalThemeModal({ onClose, theme }) {
    const [name, setName] = useState(theme?.name || "");
    const [css9, setCss] = useState(theme?.css || "");
    const ok = name.trim() && css9.trim();
    const save5 = () => {
      if (!ok) return;
      if (theme) updateLocalTheme(theme.url, { name: name.trim(), css: css9 });
      else addLocalTheme(name.trim(), css9);
      onClose();
    };
    return h(
      ModalCard,
      {
        title: theme ? "Edit local theme" : "New local theme",
        onClose,
        width: 640,
        footer: [
          h(Button, { key: "c", onClick: onClose }, "Cancel"),
          h(Button, { key: "s", variant: "primary", onClick: save5, disabled: !ok }, theme ? "Save" : "Create")
        ]
      },
      h(
        "div",
        { style: { display: "flex", flexDirection: "column", gap: 10 } },
        h("label", { className: "uspp-bloom-row-title" }, "Name"),
        h(Input, { autoFocus: true, placeholder: "My theme", value: name, onChange: (e3) => setName(e3.target.value) }),
        h("label", { className: "uspp-bloom-row-title" }, "CSS"),
        h(CodeEditor, { value: css9, onChange: setCss, placeholder: "/* your CSS */", minHeight: 260, language: "css" })
      )
    );
  }
  function ThemeCard({ t: t3 }) {
    const remove = async () => {
      const ok = await confirmDialog({ title: "Remove theme", body: `Are you sure you want to remove "${t3.name}"?`, confirmText: "Remove", danger: true });
      if (ok) removeTheme2(t3.url);
    };
    const copy = async () => {
      const ok = await copyToClipboard2(t3.url);
      showToast(ok ? "Copied URL" : "Couldn't copy URL", ok ? ToastType.SUCCESS : ToastType.ERROR);
    };
    const btn = (key, icon2, label, onClick5) => h(IconButton, { key, icon: icon2, label, onClick: onClick5, size: 3.5, className: "uspp-bloom-card-btn" });
    return h(BaseCard, {
      attrs: { "data-uspp-bloom-theme": t3.url },
      name: t3.name,
      badges: h("span", { className: "uspp-bloom-badge" }, t3.local ? "Local" : "Online"),
      description: t3.description,
      controls: [
        t3.local ? btn("edit", EditIcon, "Edit", () => openModal(({ onClose }) => h(LocalThemeModal, { onClose, theme: t3 }), { modalKey: "uspp-bloom-local-theme" })) : btn("copy", CopyIcon, "Copy URL", copy),
        btn("del", TrashIcon, "Delete", remove),
        h(Switch, { key: "switch", checked: t3.enabled, label: t3.name, onChange: (v3) => (v3 ? enableTheme : disableTheme)(t3.url) })
      ],
      footer: [
        h("span", { key: "a", className: "uspp-bloom-card-authors" }, t3.author || " "),
        h(
          "label",
          { key: "s", className: "uspp-bloom-sites uspp-bloom-muted uspp-bloom-small" },
          h("input", { type: "checkbox", checked: !!t3.allSites, onChange: (e3) => setThemeAllSites(t3.url, e3.target.checked), "data-uspp-bloom-theme-all": t3.url }),
          "Use on all sites"
        )
      ]
    });
  }
  function ThemesTab() {
    const force = useForceUpdate();
    useEffect(() => subscribeThemes(() => force()), []);
    const [query2, setQuery] = useState("");
    const [filter2, setFilter] = useState("all");
    const themes = getThemes();
    const q4 = query2.trim().toLowerCase();
    const list2 = themes.filter((t3) => (!q4 || `${t3.name} ${t3.author || ""} ${t3.description || ""}`.toLowerCase().includes(q4)) && (filter2 === "all" || filter2 === "enabled" && t3.enabled || filter2 === "disabled" && !t3.enabled || filter2 === "online" && !t3.local || filter2 === "local" && t3.local));
    const section2 = (title, desc, onManage) => h(
      "div",
      { className: "uspp-bloom-section" },
      h(
        "div",
        { className: "uspp-bloom-row" },
        h(
          "div",
          { className: "uspp-bloom-row-text" },
          h("div", { className: "uspp-bloom-row-title" }, title),
          h("div", { className: "uspp-bloom-muted uspp-bloom-small" }, desc)
        ),
        h(Button, { onClick: onManage }, "Manage")
      )
    );
    return h(
      "div",
      { className: "uspp-bloom-page", "data-uspp-bloom-page": "themes" },
      h("div", { className: "uspp-bloom-muted uspp-bloom-small" }, `Themes for ${siteLabel()}. Turn on "Use on all sites" to apply a theme everywhere.`),
      section2(
        "Online Themes",
        "Load themes from a URL. They're cached on this device and checked for updates once a day.",
        () => openModal(({ onClose }) => h(OnlineThemeModal, { onClose }), { modalKey: "uspp-bloom-online-theme" })
      ),
      section2(
        "Local Themes",
        "Custom CSS that only lives on this device.",
        () => openModal(({ onClose }) => h(LocalThemeModal, { onClose }), { modalKey: "uspp-bloom-local-theme" })
      ),
      themes.length > 0 && h(
        "div",
        { className: "uspp-bloom-toolbar" },
        h(Input, { type: "search", placeholder: `Search ${themes.length} themes...`, value: query2, onChange: (e3) => setQuery(e3.target.value) }),
        h(Select, {
          value: filter2,
          label: "Filter",
          onChange: setFilter,
          options: [["all", "All"], ["enabled", "Enabled"], ["disabled", "Disabled"], ["online", "Online"], ["local", "Local"]].map(([value, label]) => ({ value, label }))
        })
      ),
      themes.length > 0 && (list2.length ? h("div", { className: "uspp-bloom-grid" }, list2.map((t3) => h(ErrorBoundary, { key: t3.url, fallback: null }, h(ThemeCard, { t: t3 })))) : h("div", { className: "uspp-bloom-empty" }, "No themes match your search."))
    );
  }

  // .build-deps/UserscriptPP/core/settings/QuickCssTab.js
  function QuickCssTab() {
    const force = useForceUpdate();
    useEffect(() => {
      const fn2 = () => force();
      SettingsStore.addPrefixChangeListener(SITES_PATH, fn2);
      return () => SettingsStore.removePrefixChangeListener(SITES_PATH, fn2);
    }, []);
    const { css: css9, enabled } = getQuickCss();
    return h(
      "div",
      { className: "uspp-bloom-page", "data-uspp-bloom-page": "quickcss" },
      h(
        Row,
        { title: "Enable Quick CSS", description: `Applies as you type, only on ${siteLabel()}. Turning it off keeps your code but stops applying it.` },
        h(Switch, { checked: enabled, label: "Enable Quick CSS", onChange: (v3) => setQuickCss({ enabled: v3 }) })
      ),
      h(CodeEditor, { value: css9, readOnly: !enabled, placeholder: "Paste your CSS here...", minHeight: 360, language: "css", onChange: (v3) => setQuickCss({ css: v3 }) })
    );
  }

  // .build-deps/UserscriptPP/core/settings/KeybindsTab.js
  var subKeybinds = (fn2) => {
    const offs = [subscribeCommands(fn2)];
    const l3 = () => fn2();
    SettingsStore.addPrefixChangeListener("plugins.Settings.keybinds", l3);
    offs.push(() => SettingsStore.removePrefixChangeListener("plugins.Settings.keybinds", l3));
    return () => offs.forEach((o3) => o3());
  };
  function KeyCell({ id }) {
    const [rec, setRec] = useState(false);
    useEffect(() => {
      if (!rec) return void 0;
      return recordNextKey((combo) => {
        setRec(false);
        if (combo) setKeybind(id, combo);
      });
    }, [rec]);
    const k4 = keyFor(id);
    const conflicts = conflictsOf(id);
    const custom = Object.prototype.hasOwnProperty.call(userKeybinds(), id);
    return h(
      "div",
      { className: "uspp-bloom-keybind" },
      h("kbd", { className: "uspp-bloom-kbd", "data-empty": k4 ? void 0 : "" }, rec ? "Press keys…" : k4 || "None"),
      h(Button, { size: "sm", variant: "outline", onClick: () => setRec(!rec) }, rec ? "Cancel" : "Change"),
      k4 && h(Button, { size: "sm", variant: "ghost", onClick: () => setKeybind(id, "") }, "Clear"),
      custom && h(Button, { size: "sm", variant: "ghost", onClick: () => resetKeybind(id) }, "Reset"),
      conflicts.length > 0 && h("div", { className: "uspp-bloom-setting-error" }, `Also used by: ${conflicts.map((c3) => getCommand(c3)?.name ?? c3).join(", ")}`)
    );
  }
  function KeybindsTab() {
    useSubscription(subKeybinds);
    const list2 = getCommands().sort((a3, b3) => (a3.plugin ? 1 : 0) - (b3.plugin ? 1 : 0) || a3.name.localeCompare(b3.name));
    return h(
      "div",
      { className: "uspp-bloom-page", "data-uspp-bloom-page": "keybinds" },
      h("div", { className: "uspp-bloom-muted uspp-bloom-small", style: { marginBottom: 12 } }, "Click Change, then press the keys. Esc cancels. Shortcuts without Ctrl, Alt or Meta don't fire while you're typing in a text field."),
      list2.length ? h("div", { className: "uspp-bloom-section" }, list2.map((c3) => h(
        "div",
        { key: c3.id, className: "uspp-bloom-row", "data-uspp-bloom-command": c3.id },
        h(
          "div",
          { className: "uspp-bloom-row-text" },
          h("div", { className: "uspp-bloom-row-title" }, c3.name),
          h("div", { className: "uspp-bloom-muted uspp-bloom-small" }, c3.description || (c3.plugin ? `From ${c3.plugin}` : "Built in"))
        ),
        h(KeyCell, { id: c3.id })
      ))) : h("div", { className: "uspp-bloom-empty" }, "No commands.")
    );
  }

  // .build-deps/UserscriptPP/core/settings/NotificationsTab.js
  var time = (t3) => new Date(t3).toLocaleTimeString();
  function NotificationsTab() {
    useSubscription(subscribeNotifications);
    const list2 = getNotificationHistory();
    return h(
      "div",
      { className: "uspp-bloom-page", "data-uspp-bloom-page": "notifications" },
      h(
        "div",
        { className: "uspp-bloom-row", style: { marginBottom: 8 } },
        h("div", { className: "uspp-bloom-muted uspp-bloom-small" }, "Notifications shown since this page was opened (latest 50)."),
        list2.length > 0 && h(Button, { size: "sm", variant: "outline", onClick: clearNotificationHistory }, "Clear")
      ),
      list2.length ? h("div", { className: "uspp-bloom-section" }, list2.map((n2) => h(
        "div",
        {
          key: n2.id,
          className: "uspp-bloom-row uspp-bloom-notify-log",
          "data-type": n2.type,
          "data-clickable": n2.onClick ? "" : void 0,
          onClick: () => {
            try {
              n2.onClick?.();
            } catch {
            }
          }
        },
        h(
          "div",
          { className: "uspp-bloom-row-text" },
          h("div", { className: "uspp-bloom-row-title" }, n2.title),
          n2.body && h("div", { className: "uspp-bloom-muted uspp-bloom-small" }, n2.body)
        ),
        h("span", { className: "uspp-bloom-muted uspp-bloom-small" }, time(n2.at))
      ))) : h("div", { className: "uspp-bloom-empty" }, "No notifications yet.")
    );
  }

  // .build-deps/UserscriptPP/core/settings/pages.js
  var page = (C4, label) => {
    const P4 = () => h(ErrorBoundary, { fallback: h("div", { className: "uspp-bloom-page uspp-bloom-error" }, `${label} failed to render.`) }, h(C4));
    P4.displayName = `Uspp${label.replace(/\s/g, "")}Page`;
    return P4;
  };
  var BUILTIN_PAGES = Object.freeze([
    { id: TAB_IDS.plugins, key: "plugins", label: "Plugins", icon: PuzzleIcon, component: page(PluginsTab, "Plugins") },
    { id: TAB_IDS.themes, key: "themes", label: "Themes", icon: PaletteIcon, component: page(ThemesTab, "Themes") },
    { id: TAB_IDS.quickCss, key: "quickCss", label: "Quick CSS", icon: CodeIcon, component: page(QuickCssTab, "Quick CSS") },
    { id: TAB_IDS.keybinds, key: "keybinds", label: "Keybinds", icon: KeyboardIcon, component: page(KeybindsTab, "Keybinds") },
    { id: TAB_IDS.notifications, key: "notifications", label: "Notifications", icon: BellIcon, component: page(NotificationsTab, "Notifications") },
    { id: TAB_IDS.updates, key: "updates", label: "Updates", icon: ReloadIcon, component: page(UpdatesTab, "Updates") },
    { id: TAB_IDS.backup, key: "backup", label: "Backup", icon: ArchiveIcon, component: page(BackupTab, "Backup") }
  ]);
  var wrapped = /* @__PURE__ */ new WeakMap();
  var customPage = (def) => {
    let C4 = wrapped.get(def);
    if (!C4) {
      const Inner = def.component;
      C4 = () => h("div", { className: "uspp-bloom-page", "data-uspp-bloom-page": def.key }, h(ErrorBoundary, { fallback: h("div", { className: "uspp-bloom-error" }, `${def.label} failed to render.`) }, h(Inner)));
      C4.displayName = `UsppCustomPage_${def.key}`;
      wrapped.set(def, C4);
    }
    return { id: def.id, key: def.key, label: def.label, icon: def.icon || SlidersIcon, component: C4, custom: true, plugin: def.plugin };
  };
  var getSettingsPages = () => [...BUILTIN_PAGES, ...getRegisteredPages().map(customPage)];
  var pageByKey = (key) => getSettingsPages().find((p3) => p3.key === key || p3.id === key) || BUILTIN_PAGES[0];

  // .build-deps/UserscriptPP/core/settings/SettingsPanel.js
  var PANEL_KEY = "uspp-bloom-settings-panel";
  function SettingsPanel({ tab: tab2, onClose }) {
    useSubscription(subscribeSettingsPages);
    const [cur, setCur] = useState(pageByKey(tab2).key);
    const page2 = pageByKey(cur);
    return h(
      ModalCard,
      { title: SCRIPT_NAME, subtitle: `${VERSION} · ${siteLabel()}`, onClose, width: 860 },
      h(
        "div",
        { className: "uspp-bloom-panel", "data-uspp-bloom-panel": "" },
        // 页面导航放左侧边栏(同站点设置弹窗的布局),内容区顶部只留插件页自己的一排分类标签
        h("nav", { className: "uspp-bloom-panel-nav", role: "tablist", "aria-orientation": "vertical" }, getSettingsPages().map((p3) => h("button", {
          key: p3.key,
          type: "button",
          role: "tab",
          className: "uspp-bloom-panel-nav-item",
          "aria-selected": String(p3.key === cur),
          "data-uspp-bloom-panel-tab": p3.key,
          title: p3.label,
          onClick: () => setCur(p3.key)
        }, p3.icon && h(p3.icon, { size: 4 }), h("span", null, p3.label)))),
        h("div", { className: "uspp-bloom-panel-content" }, h(page2.component, { key: page2.key }))
      )
    );
  }
  function openSettingsPanel({ tab: tab2 = "plugins", plugin } = {}) {
    openModal(({ onClose }) => h(SettingsPanel, { tab: tab2, onClose }), { modalKey: PANEL_KEY });
    const p3 = typeof plugin === "string" ? plugins2[plugin] : plugin;
    if (p3) openModal(({ onClose }) => h(PluginModal, { plugin: p3, onClose }), { modalKey: `uspp-bloom-plugin-${p3.name}` });
  }
  var closeSettingsPanel = () => closeModal(PANEL_KEY);

  // .build-deps/UserscriptPP/core/ui/slot-render.js
  var logger47 = new Logger("SlotRender", "#fdba74");
  function DefaultButton({ def, ctx }) {
    const Icon = def.icon;
    return h("button", {
      type: "button",
      className: "uspp-bloom-btn uspp-bloom-btn-ghost uspp-bloom-btn-sm uspp-bloom-slot-button",
      title: def.tooltip ?? def.label,
      "data-uspp-bloom-slot-item": def.id,
      disabled: slotValue(def.disabled, ctx),
      onClick: (e3) => {
        try {
          (def.onClick ?? def.onSelect)?.(e3, ctx);
        } catch (err) {
          logger47.error(`注入点项 ${def.id} 出错`, err);
        }
      }
    }, Icon != null && (typeof Icon === "function" ? h(Icon, { size: 4 }) : Icon), def.label != null && h("span", null, def.label));
  }
  function SlotOutlet({ slot, ctx = {}, filter: filter2 }) {
    useSubscription((fn2) => onSlotChange(slot, fn2));
    const items2 = getSlotItems(slot).filter((d3) => {
      if (filter2 && !filter2(d3)) return false;
      try {
        return d3.when ? !!d3.when(ctx) : true;
      } catch {
        return false;
      }
    });
    if (!items2.length) return null;
    return h(Fragment, null, items2.map((def) => h(
      ErrorBoundary,
      { key: def.id, fallback: null, label: `slot:${slot}:${def.id}` },
      def.render ? h(def.render, ctx) : h(DefaultButton, { def, ctx })
    )));
  }
  var hosts = /* @__PURE__ */ new Set();
  var mo2 = null;
  function watchDetach() {
    if (mo2 || typeof MutationObserver === "undefined") return;
    let queued = false;
    mo2 = new MutationObserver(() => {
      if (queued) return;
      queued = true;
      setTimeout(() => {
        queued = false;
        for (const x4 of [...hosts]) if (!x4.container.isConnected) x4.unmount();
        if (!hosts.size) {
          mo2?.disconnect();
          mo2 = null;
        }
      }, 100);
    });
    mo2.observe(document.documentElement, { childList: true, subtree: true });
  }
  function renderSlot(slot, container2, ctx = {}) {
    const x4 = { slot, container: container2, ctx, root: null, dead: false };
    const draw2 = () => {
      if (x4.dead) return;
      const R3 = getRenderer();
      if (!R3) {
        setTimeout(draw2, 200);
        return;
      }
      try {
        x4.root ??= R3.createRoot(container2);
        x4.root.render(h(SlotOutlet, { slot, ctx: x4.ctx }));
      } catch (e3) {
        logger47.error(`渲染注入点 ${slot} 失败`, e3);
      }
    };
    x4.update = (next) => {
      x4.ctx = next ?? x4.ctx;
      draw2();
    };
    x4.unmount = () => {
      if (x4.dead) return;
      x4.dead = true;
      hosts.delete(x4);
      try {
        x4.root?.unmount();
      } catch {
      }
    };
    hosts.add(x4);
    watchDetach();
    draw2();
    return { update: x4.update, unmount: x4.unmount };
  }

  // .build-deps/UserscriptPP/core/settings/FailedPlugins.js
  var failedPlugins = () => Object.values(plugins2).filter((p3) => isPluginEnabled2(p3.name) && !p3.started && p3.startError);
  async function promptReload() {
    if (!pendingReload.size) return;
    if (await confirmDialog({ title: "Reload required", body: `${[...pendingReload].join(", ")} ${pendingReload.size === 1 ? "needs" : "need"} a page reload to apply.`, confirmText: "Reload", cancelText: "Later" })) location.reload();
  }
  var errText = (e3) => e3?.stack || `${e3?.name ?? "Error"}: ${e3?.message ?? e3}`;
  function FailedList({ onClose }) {
    const [, force] = useState(0);
    const list2 = failedPlugins();
    return h(
      ModalCard,
      { title: "Plugins that failed to start", subtitle: "Each one is still enabled. Disable it if it keeps failing.", onClose, width: 720 },
      list2.length ? list2.map((p3) => h(
        "div",
        { key: p3.name, className: "uspp-bloom-section uspp-bloom-failed", "data-uspp-bloom-failed": p3.name },
        h(
          "div",
          { className: "uspp-bloom-row" },
          h(
            "div",
            { className: "uspp-bloom-row-text" },
            h("div", { className: "uspp-bloom-row-title" }, p3.name),
            h("div", { className: "uspp-bloom-muted uspp-bloom-small" }, String(p3.startError?.message ?? p3.startError))
          ),
          !p3.required && h(Button, { size: "sm", variant: "danger", onClick: async () => {
            await turnOffPlugin(p3.name, (_3, need) => {
              if (need) promptReload();
            });
            force((x4) => x4 + 1);
          } }, "Disable")
        ),
        h("pre", { className: "uspp-bloom-stack" }, errText(p3.startError))
      )) : h("div", { className: "uspp-bloom-empty" }, "All plugins are running now.")
    );
  }
  var openFailedList = () => openModal(({ onClose }) => h(FailedList, { onClose }), { modalKey: "uspp-bloom-failed-plugins" });
  function showFailureSummary() {
    const list2 = failedPlugins();
    if (!list2.length) return 0;
    showNotice2({
      type: "WARNING",
      message: `${list2.length} plugin${list2.length === 1 ? "" : "s"} failed to start: ${list2.map((p3) => p3.name).join(", ")}`,
      action: { label: "Details", onClick: openFailedList }
    });
    return list2.length;
  }

  // .build-deps/UserscriptPP/core/lib/webpack.js
  var fnToString3 = Function.prototype.toString;

  // .build-deps/UserscriptPP/core/index.js
  var adoptItem = (def) => def && typeof def === "object" ? { ...def, ...Object.fromEntries(["onClick", "onSelect", "render", "patch"].filter((k4) => typeof def[k4] === "function" && !(def[k4].prototype && def[k4].prototype.isReactComponent)).map((k4) => [k4, adopt3(def[k4])])) } : def;
  var adoptHooks = (hooks2) => hooks2 && typeof hooks2 === "object" ? Object.fromEntries(Object.entries(hooks2).map(([k4, v3]) => [k4, k4 === "instead" ? adopt3(v3, (args, next) => next(...args)) : adopt3(v3)])) : hooks2;
  var logger48 = new Logger("Core", "#c4b5fd");
  var DEFAULT_READY_TIMEOUT = 15e3;
  var BUILD_SITES = typeof define_USPP_SITES_default !== "undefined" ? define_USPP_SITES_default : [];
  function step2(label, fn2) {
    try {
      return fn2();
    } catch (e3) {
      logger48.error(`${label} 失败`, e3);
    }
  }
  function openPluginSettings2(plugin, focusKey) {
    const p3 = typeof plugin === "string" ? plugins2[plugin] : plugin;
    if (!p3) return false;
    openModal(({ onClose }) => h(PluginModal, { plugin: p3, onClose }), { modalKey: `uspp-bloom-plugin-${p3.name}` });
    if (focusKey) setTimeout(() => {
      const el = queryUi(`[data-uspp-bloom-setting="${String(focusKey).replace(/["\\]/g, "")}"]`);
      if (!el) return;
      try {
        el.scrollIntoView({ block: "center" });
      } catch {
      }
      el.classList.add("uspp-bloom-setting-flash");
      setTimeout(() => el.classList.remove("uspp-bloom-setting-flash"), 1600);
    }, 80);
    return true;
  }
  function showSafeModeNotice() {
    const info = lastBootInfo();
    const why = safeModeReason() === "crash" ? `The page may have been broken by a plugin${info.lastPlugin ? ` (last starting: ${info.lastPlugin})` : ""}${info.failed.length ? `; failed: ${info.failed.join(", ")}` : ""}.` : "Started in safe mode on request.";
    showNotice2({ type: "WARNING", message: `${SCRIPT_NAME} is in safe mode: only required plugins run, no themes or Quick CSS. ${why}`, action: { label: "Exit safe mode", onClick: exitSafeMode, close: false } });
  }
  function openSettings2(opts = {}) {
    const host2 = getSite().settingsHost;
    if (host2 && typeof host2.open === "function" && PlainSettings.plugins.Settings?.showSiteEntry !== false) {
      let ok = false;
      try {
        ok = !!host2.open(opts);
      } catch (e3) {
        logger48.warn("站点设置界面打开失败", e3);
      }
      if (ok) {
        setTimeout(() => {
          const shown4 = typeof host2.isOpen === "function" ? host2.isOpen() : !!queryUi("[data-uspp-bloom-page]");
          if (!shown4) openSettingsPanel(opts);
        }, 800);
        return "site";
      }
    }
    openSettingsPanel(opts);
    return "panel";
  }
  function countIdleMutations(ms = 8e3) {
    const ours = (n2) => n2 && n2.nodeType === 1 && (n2.tagName.toLowerCase().startsWith("uspp-bloom-") || [...n2.attributes].some((a3) => a3.name.startsWith("data-uspp-bloom")) || [...n2.classList].some((c3) => c3.startsWith("uspp-bloom-")) || !!n2.querySelector?.("[data-uspp-bloom],[class*='uspp-bloom-'],uspp-bloom-root"));
    return new Promise((resolve) => {
      let count2 = 0;
      const samples = [];
      const mo3 = new MutationObserver((list2) => {
        for (const m3 of list2) {
          const hit = [...m3.addedNodes, ...m3.removedNodes].some(ours) || m3.type === "attributes" && (ours(m3.target) || m3.attributeName?.startsWith("data-uspp-bloom"));
          if (hit) {
            count2++;
            if (samples.length < 10) samples.push(m3.target?.nodeName);
          }
        }
      });
      mo3.observe(document.documentElement, { childList: true, subtree: true, attributes: true });
      setTimeout(() => {
        mo3.disconnect();
        resolve({ count: count2, samples });
      }, ms);
    });
  }
  function installAliases(api) {
    const names = /* @__PURE__ */ new Set();
    for (const s3 of getSites()) for (const k4 of Object.keys(s3.api || {})) names.add(k4);
    for (const name of names) {
      if (name in api) continue;
      Object.defineProperty(api, name, {
        enumerable: true,
        get() {
          const own = getSite().api;
          if (own && name in own) return own[name];
          const sample = getSites().map((s3) => s3.api?.[name]).find((v3) => v3 != null);
          if (typeof sample === "function") return (...args) => {
            logger48.debug(`${name} 只在 ${siteNamesWith(name)} 上可用,当前站点忽略`, args[0]);
          };
          return {};
        }
      });
    }
  }
  var siteNamesWith = (name) => getSites().filter((s3) => s3.api && name in s3.api).map((s3) => s3.name).join("、");
  function registerHostPatches() {
    const host2 = getSite().settingsHost;
    (host2?.patches || []).forEach((patch2, i3) => {
      try {
        addPatch(patch2, "Settings", { key: `Settings#host${i3}`, self: { key: "settingsHost", expr: `${INSTANCE_EXPR}.site.settingsHost` } });
      } catch (e3) {
        logger48.error(`登记站点设置入口的第 ${i3} 条补丁失败`, e3);
      }
    });
  }
  function waitSiteReady(site, cb) {
    let fired = false;
    const r3 = site.ready;
    const timeoutMs = r3 && typeof r3 === "object" && r3.timeout || site.readyTimeout || DEFAULT_READY_TIMEOUT;
    const offs = [];
    const fire = () => {
      if (fired) return;
      fired = true;
      offs.forEach((o3) => {
        try {
          o3();
        } catch {
        }
      });
      clearTimeout(timer4);
      cb();
    };
    const timer4 = setTimeout(fire, r3 ? timeoutMs : 0);
    if (!r3) return;
    if (typeof r3 === "function") {
      const check4 = () => {
        try {
          if (r3()) fire();
        } catch {
        }
      };
      const iv = setInterval(check4, 200);
      offs.push(() => clearInterval(iv), onModuleLoad(check4));
      check4();
      return;
    }
    if (typeof r3.module === "function") {
      offs.push(waitFor(r3.module, () => setTimeout(fire, 0)));
      offs.push(onTakeover(() => {
        if (!runtime.registry) fire();
      }));
      step2("扫描模块缓存", rescanRuntimeCache);
    }
    if (r3.element) waitForElement(r3.element).then((el) => {
      if (el) fire();
    });
  }
  function checkFingerprint(site) {
    const chunkPath = site.driverOptions?.chunkPath;
    const base = (s3) => {
      try {
        return new URL(s3, location.href).pathname.split("/").pop();
      } catch {
        return String(s3).split("/").pop();
      }
    };
    const names = /* @__PURE__ */ new Set();
    if (site.driver === "webpack") {
      for (const s3 of document.querySelectorAll("script[src]")) {
        try {
          if (new URL(s3.src, location.href).origin === location.origin) names.add(base(s3.src));
        } catch {
        }
      }
    } else {
      if (chunkPath) for (const s3 of document.querySelectorAll(`script[src*="${chunkPath}"]`)) names.add(base(s3.src));
      for (const p3 of chunkPaths) names.add(base(p3));
    }
    const now2 = [...names].filter(Boolean).sort();
    if (!now2.length) return;
    const prev = Array.isArray(readPartition().chunkFingerprint) ? readPartition().chunkFingerprint : null;
    if (prev && prev.length) {
      const set = new Set(prev);
      const overlap = now2.filter((n2) => set.has(n2)).length;
      if (overlap / Math.max(now2.length, prev.length) < 0.5) {
        logger48.warn(`${site.name} 的构建已变化(分块文件重合不到一半),部分补丁可能失效`);
        alertSiteChange(site, `build:${now2.slice(0, 3).join(",")}`);
      }
    }
    if (!prev || prev.join("\n") !== now2.join("\n")) writePartition().chunkFingerprint = now2;
  }
  function alertSiteChange(site, reason2) {
    const key = `${VERSION}|${reason2}`;
    const part = readPartition();
    if (part.siteChangeNotice === key) return;
    writePartition().siteChangeNotice = key;
    notify3({
      title: `${site.name} has changed`,
      body: `${SCRIPT_NAME} may not work fully on this version of the site until it is updated.${SUPPORT_URL ? " Click to report it." : ""}`,
      type: "warning",
      duration: 15e3,
      onClick: SUPPORT_URL ? () => reportIssue() : void 0
    });
  }
  onPluginTripped((name, s3) => notify3({
    title: `${name} was turned off`,
    body: `It kept failing on this page (${s3.recent.length} errors in a short time). It will start again when you reload. Last error: ${s3.last?.message ?? "unknown"}`,
    type: "error",
    duration: 15e3,
    plugin: name
  }));
  function retryFailed(list2) {
    let pending3 = list2.map((p3) => p3.name);
    const attempt = () => {
      rescanRuntimeCache();
      pending3 = retryPlugins(pending3);
    };
    const tick = debounce(() => {
      attempt();
      if (!pending3.length) {
        off();
        clearTimeout(last3);
        logger48.info("之前启动失败的插件已全部启动");
      }
    }, 200);
    const off = onModuleLoad(tick);
    const last3 = setTimeout(() => {
      off();
      tick.cancel?.();
      attempt();
      if (pending3.length) logger48.warn(`以下插件启动失败:${pending3.join(", ")}`);
      else logger48.info("之前启动失败的插件已全部启动");
      step2("启动失败汇总", showFailureSummary);
    }, DEFAULT_READY_TIMEOUT);
  }
  var NAMESPACES = {
    webpack: [
      "filters",
      "find",
      "findAll",
      "findByProps",
      "findByCode",
      "findByDisplayName",
      "findComponentByCode",
      "findExportedComponent",
      "findStore",
      "findModuleId",
      "findModuleFactory",
      "mapMangledModule",
      "requireModule",
      "waitFor",
      "findCssClasses",
      "mapMangledCssClasses",
      "findBulk",
      "extractAndLoadChunks",
      "extractAndLoadChunksLazy",
      "DefaultChunkLoadRegex",
      "loadChunk",
      "importModule",
      "injectExports",
      "search",
      "onModuleLoad",
      "getAllStores",
      "isZustandStore",
      "findReact",
      "syncModuleCache",
      "moduleCacheVersion",
      "addPatch",
      "patches",
      "patchStats",
      "patchResults",
      "patchReport",
      "getPatchedCode",
      "onPatchBypassed",
      "registerInjectionFallback"
    ],
    dom: [
      "waitForElement",
      "observe",
      "setAttr",
      "setText",
      "toggleClass",
      "setStyle",
      "mount",
      "unmount",
      "getFiber",
      "getProps",
      "walkFiberUp",
      "findFiberProps",
      "addRenderHook",
      "asArray",
      "treeHas",
      "onRouteChange"
    ],
    net: ["onRequest", "onResponse", "rewriteRequest", "rewriteResponse", "onWebSocket", "onEventSource", "makeResponse", "fetchExternal"],
    ui: [
      "react",
      "components",
      "icons",
      "openModal",
      "closeModal",
      "closeAllModals",
      "ensureUiRoot",
      "showToast",
      "dismissToast",
      "ToastType",
      "showNotice",
      "closeNotice",
      "notify",
      "getNotificationHistory",
      "theme",
      "highlightCss",
      "createExternalStore",
      "createSelectionStore",
      "useExternalStore",
      "useFiltered",
      "useAsyncAction",
      "ErrorBoundary",
      "openPalette",
      "closePalette",
      "renderSlot",
      "SlotOutlet"
    ],
    settings: [
      "Settings",
      "PlainSettings",
      "SettingsStore",
      "openSettings",
      "openSettingsPanel",
      "closeSettingsPanel",
      "openPluginSettings",
      "settingsPages",
      "registerSettingsPage",
      "exportSettings",
      "importSettings",
      "previewImport",
      "undoImport",
      "lastImport",
      "parseBackup",
      "exportData",
      "importData",
      "DataStore"
    ],
    themes: [
      "getThemes",
      "addTheme",
      "addLocalTheme",
      "updateLocalTheme",
      "removeTheme",
      "enableTheme",
      "disableTheme",
      "setThemeAllSites",
      "isThemesEnabled",
      "setThemesEnabled",
      "isOnlineThemesEnabled",
      "setOnlineThemesEnabled",
      "getQuickCss",
      "setQuickCss",
      "registerStyle",
      "enableStyle",
      "disableStyle",
      "unregisterStyle"
    ]
  };
  var LAZY_NAMES = {
    find: "findLazy",
    byProps: "findByPropsLazy",
    byCode: "findByCodeLazy",
    byDisplayName: "findByDisplayNameLazy",
    componentByCode: "findComponentByCodeLazy",
    exportedComponent: "findExportedComponentLazy",
    store: "findStoreLazy",
    cssClasses: "findCssClassesLazy",
    mapMangledModule: "mapMangledModuleLazy"
  };
  function forwardTo(api, map, extra = {}) {
    const o3 = { ...extra };
    for (const [k4, name] of Object.entries(map)) {
      if (!(name in api)) continue;
      Object.defineProperty(o3, k4, { get: () => api[name], enumerable: true });
    }
    return Object.freeze(o3);
  }
  function installNamespaces(api) {
    for (const [ns, names] of Object.entries(NAMESPACES)) {
      if (ns in api) {
        logger48.warn(`接口分组 ${ns} 和已有名字冲突,跳过`);
        continue;
      }
      const map = Object.fromEntries(names.map((n2) => [n2, n2]));
      if (ns === "webpack") api[ns] = forwardTo(api, map, { lazy: forwardTo(api, LAZY_NAMES) });
      else api[ns] = forwardTo(api, map);
    }
  }
  var materialize = (entry2, api) => typeof entry2 === "function" ? entry2(api) : entry2;
  function main() {
    if (W3.top !== W3.self) return;
    if (W3[INSTANCE_KEY]) {
      console.info(`[${SCRIPT_NAME}] 本脚本已在运行,跳过重复注入`);
      return;
    }
    step2("安全模式判定", beginBoot);
    let resolveReady;
    const onceReady = new Promise((r3) => {
      resolveReady = r3;
    });
    let siteReadyDone = false;
    const api = {
      version: VERSION,
      frameworkVersion: FRAMEWORK_VERSION,
      apiVersion: API_VERSION,
      buildType: BUILD_TYPE,
      scriptId: SCRIPT_ID,
      scriptName: SCRIPT_NAME,
      // 本脚本页面上名字的前缀(类名、元素名、data- 标记都以它开头),站点适配拼名字时用
      prefix: "uspp-bloom-",
      buildSites: BUILD_SITES.slice(),
      // 站点
      defineSite,
      // 运行时注册站点只作开发构建里的控制台调试手段
      registerSite: (def) => {
        if (true) {
          logger48.warn("registerSite 只在开发构建里可用");
          return false;
        }
        return registerSiteRuntime(def);
      },
      get site() {
        return getSite();
      },
      get sites() {
        return Object.fromEntries(getSites().map((s3) => [s3.id, s3]));
      },
      isSite,
      siteKey,
      // 插件
      plugins: plugins2,
      registerPlugin,
      startPlugin: startPluginApi,
      stopPlugin: stopPluginApi,
      startPluginAsync,
      stopPluginAsync,
      isPluginEnabled: isPluginEnabled2,
      togglePlugin,
      setPluginEnabled: setPluginEnabled2,
      restartPlugin,
      pluginPhase,
      pluginStatus,
      reloadNeeded: () => [...pendingReload],
      definePlugin: definePlugin2,
      definePluginSettings: definePluginSettings2,
      migratePluginSettings,
      migratePluginSetting,
      getVisibleSettings,
      OptionType: OptionType2,
      StartAt: StartAt2,
      // 设置
      Settings,
      PlainSettings,
      SettingsStore,
      openSettings: openSettings2,
      openSettingsPanel,
      closeSettingsPanel,
      openPluginSettings: openPluginSettings2,
      get settingsPages() {
        return getSettingsPages();
      },
      registerSettingsPage: (def) => ownByCurrent(registerSettingsPage(def)),
      exportSettings,
      importSettings,
      previewImport,
      undoImport,
      lastImport,
      parseBackup,
      exportData,
      importData,
      // 打包器(只在使用打包器驱动的站点上有内容)
      addPatch: (patch2, pluginName) => addPatch(patch2, pluginName),
      patches,
      patchStats,
      patchResults,
      patchReport: () => ({ ...patchReport(), notApplicable: [...patchesNotApplicable] }),
      getPatchedCode,
      // 这几个登记函数的回调也以登记它的插件身份运行(站点兜底钩子在回调里装,不能归到恰好在栈上的别的插件)
      onPatchBypassed: (name, cb) => ownByCurrent(onPatchBypassed(name, adopt3(cb))),
      registerInjectionFallback,
      // 模块查找
      filters,
      find,
      findAll,
      findByProps,
      findByCode,
      findByDisplayName,
      findComponentByCode,
      findExportedComponent,
      findStore,
      findLazy,
      findByPropsLazy,
      findByCodeLazy,
      findByDisplayNameLazy,
      findComponentByCodeLazy,
      findExportedComponentLazy,
      findStoreLazy,
      findModuleId,
      findModuleFactory,
      mapMangledModule,
      mapMangledModuleLazy,
      requireModule,
      waitFor: (filter2, cb, ms) => ownByCurrent(waitFor(filter2, adopt3(cb), ms)),
      findCssClasses,
      findCssClassesLazy,
      mapMangledCssClasses,
      findBulk,
      extractAndLoadChunks,
      extractAndLoadChunksLazy,
      DefaultChunkLoadRegex,
      loadChunk,
      importModule,
      injectExports,
      search,
      onModuleLoad: (cb) => ownByCurrent(onModuleLoad(adopt3(cb))),
      onceReady,
      getAllStores,
      isZustandStore,
      findReact: getReact2,
      // 被其他脚本包装执行的模块只在运行时缓存里:并入本系统的缓存;版本号在缓存变化时递增
      syncModuleCache: () => {
        try {
          syncRuntimeCache();
        } catch {
        }
      },
      moduleCacheVersion: getCacheVersion,
      // DOM / fiber / JSX
      waitForElement,
      observe: (sel, opts) => ownByCurrent(observe2(sel, opts && typeof opts === "object" ? { ...opts, added: adopt3(opts.added), removed: adopt3(opts.removed) } : opts)),
      setAttr,
      setText,
      toggleClass,
      setStyle,
      mount: mount2,
      unmount,
      getFiber,
      getProps,
      walkFiberUp,
      findFiberProps,
      addRenderHook: (type, fn2) => ownByCurrent(addRenderHook(type, adopt3(fn2))),
      asArray,
      treeHas,
      // 方法补丁器
      patchMethod: (obj, name, hooks2) => ownByCurrent(patchMethod(obj, name, adoptHooks(hooks2))),
      isPatched,
      // 路由 / 网络
      onRouteChange: (fn2) => ownByCurrent(onRouteChange4(adopt3(fn2))),
      onRequest: (m3, fn2) => ownByCurrent(onRequest(m3, adopt3(fn2))),
      onResponse: (m3, fn2) => ownByCurrent(onResponse(m3, adopt3(fn2))),
      rewriteRequest: (m3, fn2) => ownByCurrent(rewriteRequest(m3, adopt3(fn2))),
      rewriteResponse: (m3, fn2) => ownByCurrent(rewriteResponse(m3, adopt3(fn2))),
      onWebSocket: (m3, hooks2) => ownByCurrent(onWebSocket(m3, adoptHooks(hooks2))),
      onEventSource: (m3, hooks2) => ownByCurrent(onEventSource(m3, adoptHooks(hooks2))),
      makeResponse,
      // 插件数据
      DataStore: { for: dataStoreFor },
      // 注入点
      // 在插件里调用时归这个插件(停了自动撤掉,同 id 再加是替换);不在任何插件里调用时不归谁,回调也以无主身份运行
      addSlotItem: (slot, id, def) => {
        const owner = currentOwner();
        const own = owner ? addScopedSlotItem(owner, slot, id, def) : null;
        if (own) return own;
        addSlotItem(slot, id, adoptItem(def));
        return () => removeSlotItem(slot, id);
      },
      removeSlotItem,
      getSlotItems,
      onSlotChange: (slot, fn2) => ownByCurrent(onSlotChange(slot, adopt3(fn2))),
      getSlotVersion,
      renderSlot,
      SlotOutlet,
      applyMenuPatches,
      // 拦截器
      addInterceptor: (name, fn2, opts) => ownByCurrent(addInterceptor(name, adopt3(fn2), opts)),
      runInterceptors,
      hasInterceptors,
      // 命令、搜索栏、快捷键
      registerCommand: (def) => ownByCurrent(registerCommand(def && typeof def.run === "function" ? { ...def, run: adopt3(def.run) } : def)),
      runCommand,
      getCommands,
      keyFor,
      openPalette,
      closePalette,
      // 安全模式、诊断
      isSafeMode,
      reloadInSafeMode,
      exitSafeMode,
      collectDiagnostics,
      copyDiagnostics,
      pluginErrorStats,
      openFailedPlugins: openFailedList,
      // 更新
      checkForUpdate,
      installUpdate,
      openChangelog,
      changelog: CHANGELOG,
      // 界面
      react: {
        h,
        Fragment,
        getReact,
        getRenderer,
        usingSiteRenderer,
        useState,
        useEffect,
        useLayoutEffect,
        useMemo,
        useRef,
        useCallback,
        useReducer,
        useContext,
        useId,
        useSyncExternalStore,
        useForceUpdate,
        useSubscription
      },
      components: { ...components_exports, ...kit_exports, ModalCard, confirmDialog, SlotOutlet },
      highlightCss,
      createExternalStore,
      createSelectionStore,
      useExternalStore,
      useFiltered,
      useAsyncAction,
      icons: icons_exports,
      openModal,
      closeModal,
      closeAllModals,
      ensureUiRoot: () => diag.noEarlyUiRoot ? trace("uiRoot.early.skipped") : ensureRoot(),
      showToast,
      dismissToast,
      ToastType,
      showNotice: showNotice2,
      closeNotice: closeNotice2,
      notify: notify3,
      getNotificationHistory,
      theme: currentTheme,
      // 样式与主题(作用于当前站点分区)
      registerStyle: (name, css9) => registerStyle2(name, css9),
      enableStyle,
      disableStyle,
      unregisterStyle,
      classNameFactory: classNameFactory2,
      classes: classes2,
      getThemes,
      addTheme,
      addLocalTheme,
      updateLocalTheme,
      removeTheme: removeTheme2,
      enableTheme,
      disableTheme,
      setThemeAllSites,
      isThemesEnabled,
      setThemesEnabled,
      isOnlineThemesEnabled,
      setOnlineThemesEnabled,
      getQuickCss,
      setQuickCss,
      // 事件
      subscribe: (ev, fn2) => ownByCurrent(subscribe(ev, adopt3(fn2))),
      dispatch,
      Events,
      // 工具
      Logger,
      ErrorBoundary,
      makeLazy,
      proxyLazy,
      fetchExternal,
      copyToClipboard: copyToClipboard2,
      debounce,
      sleep,
      onlyOnce,
      escapeRegExp,
      humanizeKey,
      matchesUrl,
      matchPattern,
      isChromium,
      countIdleMutations
    };
    if (false) {
      api.checkPatches = checkPatchesInPage;
      api.failedFinders = failedFinders;
      api.replacePlugin = replacePlugin;
      trackFinders(api, [
        "find",
        "findAll",
        "findByProps",
        "findByCode",
        "findByDisplayName",
        "findComponentByCode",
        "findExportedComponent",
        "findStore",
        "findModuleId",
        "findModuleFactory",
        "mapMangledModule",
        "findCssClasses",
        "findLazy",
        "findByPropsLazy",
        "findByCodeLazy",
        "findByDisplayNameLazy",
        "findComponentByCodeLazy",
        "findExportedComponentLazy",
        "findStoreLazy",
        "findCssClassesLazy",
        "mapMangledModuleLazy"
      ]);
      api.diag = { key: DIAG_KEY, config: diag, report: diagReport, set: (c3) => {
        W3.localStorage.setItem(DIAG_KEY, JSON.stringify(c3));
        return "已保存,硬刷新后生效";
      }, clear: () => {
        W3.localStorage.removeItem(DIAG_KEY);
        return "已清除,硬刷新后生效";
      } };
      setDiagExtra(() => {
        const rep = patchReport();
        let cacheIds = null;
        try {
          cacheIds = runtime.cache ? Object.keys(runtime.cache) : null;
        } catch {
        }
        return {
          stats: { ...rep.stats, orphaned: rep.orphaned.length },
          plugins: Object.values(plugins2).map((p3) => `${p3.name}:${p3.started}`),
          moduleCache: moduleCache.size,
          runtimeCache: cacheIds ? cacheIds.length : null,
          runtimeCacheIds: cacheIds
        };
      });
      if (diagOn) logger48.warn(`诊断开关已打开:${JSON.stringify(diag)}(${DIAG_KEY})`);
    }
    installNamespaces(api);
    setPluginResolver((name) => plugins2[name] ?? null);
    setSelfInvoker((t3, fn2, a3) => t3 && plugins2[t3.name] === t3 ? runAs(t3.name, () => fn2.apply(t3, a3)) : fn2.apply(t3, a3));
    setPluginDeadCheck((p3) => !["running", "starting", "waiting"].includes(pluginPhase(p3)));
    setSelfTarget("settingsHost", () => getSite().settingsHost ?? null);
    installBridge(W3, api);
    if (GLOBAL_NAME) {
      if (GLOBAL_NAME in W3) logger48.warn(`全局名字 ${GLOBAL_NAME} 已被占用,未挂调试入口`);
      else Object.defineProperty(W3, GLOBAL_NAME, { value: api, writable: false, configurable: true, enumerable: false });
    }
    const syncLoaded = step2("同步读取设置", loadSync);
    step2("注册核心插件", () => addPlugin(settings_default2));
    setSettingsOpener(() => openSettings2());
    setPaletteOpener((name, key) => {
      openSettingsPanel({ tab: "plugins" });
      openPluginSettings2(name, key);
    });
    setPatchSummary(() => {
      const r3 = patchReport();
      return r3?.stats ? { ...r3.stats, orphaned: r3.orphaned?.length ?? 0 } : null;
    });
    const sitePlugins = [];
    for (const entry2 of sites_default) {
      step2(`载入站点 ${entry2?.id ?? ""}`, () => {
        const def = materialize(entry2.site, api);
        if (!def) return;
        addSite(def);
        for (const pe of entry2.plugins || []) {
          const pd = materialize(pe, api);
          if (pd) {
            pd.site = def.id;
            sitePlugins.push(pd);
          }
        }
        for (const pd of def.plugins || []) {
          pd.site ??= def.id;
          sitePlugins.push(pd);
        }
      });
    }
    const site = selectSite();
    step2("站点事件", () => setSiteEvents(site.events));
    step2("站点拦截器", () => setSiteInterceptors(site.interceptors));
    step2("站点别名", () => installAliases(api));
    const genericPlugins = plugins_default.map((e3) => step2("载入通用插件", () => materialize(e3, api))).filter(Boolean);
    for (const def of genericPlugins) {
      def.site ??= "*";
      step2(`注册插件 ${def.name}`, () => addPlugin(def));
    }
    for (const def of sitePlugins) step2(`注册插件 ${def.name}`, () => addPlugin(def));
    step2("菜单命令", installMenuCommands);
    step2("悬浮按钮", installFloating);
    step2("注册界面样式", () => registerStyle2("uspp-bloom-ui", UI_CSS));
    if (typeof site.routeInfo === "function") setRouteParser(site.routeInfo);
    if (site.network) step2("网络旁路", installNetworkHooks);
    if (site.route) step2("路由工具", installRouteWatcher);
    function registerPatchesOnce() {
      if (!syncLoaded) step2("读取启动快照", applyBootSnapshot);
      registerPatches();
    }
    if (site.driver === "turbopack") {
      setChunkPrefix(site.driverOptions?.chunkPath);
      step2("登记补丁", registerPatchesOnce);
      if (diag.noHostPatches) trace("hostPatches.skipped");
      else step2("登记站点设置入口补丁", registerHostPatches);
      if (diag.noTurbopack) trace("turbopack.skipped");
      else {
        step2("安装打包器拦截", installInterceptor);
        step2("监视打包器", () => watchInstrumentation(2e4));
      }
    } else if (site.driver === "webpack") {
      step2("登记补丁", registerPatchesOnce);
      if (diag.noHostPatches) trace("hostPatches.skipped");
      else step2("登记站点设置入口补丁", registerHostPatches);
      if (false) step2("安装打包器拦截", () => installWebpack(site.driverOptions || {}));
    } else if (site.driver) {
      logger48.warn(`不支持的打包器驱动:${site.driver}`);
    }
    logger48.info(`${SCRIPT_NAME} ${VERSION}(${BUILD_TYPE}),脚本 ID ${SCRIPT_ID},当前站点 ${site.id},已注册 ${Object.keys(plugins2).length} 个插件`);
    (async () => {
      try {
        await loadAsync();
      } catch (e3) {
        logger48.error("读取设置失败", e3);
      }
      step2("安装卸载保存", installUnloadSave);
      step2("多标签页同步", installCrossTabSync);
      const keepData = step2("清理旧设置", () => cleanStaleSettings());
      if (keepData) step2("清理旧插件数据", () => {
        pruneData(keepData);
      });
      step2("快捷键", installKeybinds);
      if (false) step2("热重载", () => startHotClient(HOT_URL, {
        onPlugin(ev) {
          if (!plugins2[ev.name]) {
            notify3({ title: "Hot reload", body: `${ev.name} is new: reinstall the dev build to load it.`, type: "info" });
            return;
          }
          const def = evalPluginChunk(ev.code, api, ev.name);
          if (ev.dev) def.dev = true;
          if (ev.chromium) def.chromiumOnly = true;
          def.site ??= ev.site;
          const r3 = replacePlugin(def);
          trace("hot.replace", ev.name, r3);
          if (r3.reason === "patches") notify3({ title: "Hot reload", body: `${ev.name} has bundler patches: reinstall the dev build and reload.`, type: "warning" });
          else if (!r3.ok) showToast(`${ev.name} failed to restart: ${r3.error?.message ?? r3.reason}`, ToastType.ERROR);
          else if (r3.started) showToast(`Reloaded ${ev.name}`, ToastType.SUCCESS);
          else showToast(`Replaced ${ev.name} (not running: ${r3.phase})`, ToastType.INFO);
        },
        onFull(reason2) {
          notify3({ title: "Dev build rebuilt", body: `Reinstall the dev build and reload the page${reason2 ? ` (${reason2})` : ""}.`, type: "info" });
        }
      }));
      step2("记录插件", recordKnownPlugins);
      step2("强制依赖", enforceDependencies);
      step2("记下启动配置", bootSnapshot);
      if (site.driver === "turbopack" || site.driver === "webpack") step2("核对补丁计划", () => {
        const changed = checkPatchPlan();
        if (!changed.length) return;
        dispatch(Events.RELOAD_NEEDED, { reason: "patches", plugins: changed });
        notify3({ title: "Reload to apply", body: `Settings for ${changed.join(", ")} differ from what this page started with; reload the page to apply them.`, type: "info" });
      });
      step2("启动 Init 插件", () => startAllAt(StartAt2.Init));
      const onDom = () => {
        step2("启动 DOMContentLoaded 插件", () => startAllAt(StartAt2.DOMContentLoaded));
        if (isSafeMode()) step2("安全模式提示", showSafeModeNotice);
        if (diag.noSiteStart) trace("site.start.skipped");
        else {
          trace("site.start");
          step2("站点启动", () => site.start?.call(site, api));
        }
        waitSiteReady(site, () => onSiteReady(site));
      };
      if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", onDom, { once: true });
      else onDom();
    })();
    function onSiteReady(s3) {
      if (siteReadyDone) return;
      siteReadyDone = true;
      trace("site.ready", s3.id);
      markSiteReady();
      if (s3.driver) step2("扫描模块缓存", rescanRuntimeCache);
      step2("onceReady", () => resolveReady());
      dispatch(Events.SITE_READY, { site: s3.id });
      afterReconcile(() => {
        const failed2 = step2("启动 SiteReady 插件", () => startAllAt(StartAt2.SiteReady)) || [];
        if (failed2.length) retryFailed(failed2);
        else setTimeout(() => step2("启动失败汇总", showFailureSummary), 0);
        step2("启动完成", () => markBootHealthy());
      });
      if (s3.driver) {
        logger48.info(`站点已就绪,已加载 ${moduleCache.size} 个模块`);
        setInterval(() => {
          try {
            syncRuntimeCache();
          } catch {
          }
        }, 2e3);
        setTimeout(() => step2("补丁健康报告", () => {
          if (logHealthReport()?.siteChanged) alertSiteChange(s3, "patches");
        }), 5e3);
        if (false) setTimeout(() => step2("查找器报告", () => {
          const bad = failedFinders();
          if (bad.length) logger48.debug(`${bad.length} 个查找器解析为空(站点改版时最先失效):`, bad.map((f3) => f3.finder));
        }), 8e3);
        setTimeout(() => step2("构建指纹", () => checkFingerprint(s3)), 0);
      }
    }
    function registerSiteRuntime(entry2) {
      const def = typeof entry2 === "function" ? entry2(api) : entry2;
      if (!addSite(def, { runtime: true })) return false;
      const stored = getSiteById(def.id);
      if (!switchTo(stored)) return true;
      logger48.info(`已切换到运行时注册的站点 ${stored.id}`);
      setSiteEvents(stored.events);
      setSiteInterceptors(stored.interceptors);
      installAliases(api);
      if (typeof stored.routeInfo === "function") setRouteParser(stored.routeInfo);
      if (stored.route) installRouteWatcher();
      for (const pd of stored.plugins || []) {
        pd.site ??= stored.id;
        addPlugin(pd, { runtime: true });
      }
      enforceDependencies();
      for (const stage of [StartAt2.Init, StartAt2.DOMContentLoaded]) startAllAt(stage);
      step2("站点启动", () => stored.start?.call(stored, api));
      siteReadyDone = false;
      waitSiteReady(stored, () => onSiteReady(stored));
      return true;
    }
  }
  try {
    main();
  } catch (e3) {
    console.error(`[${SCRIPT_NAME}] 启动失败`, e3);
  }
})();
