---
title: Projects
description: Things I've built that I'm allowed to point at.
lede: |
  Things I've built that I'm allowed to point at. *Most of the rest lives inside companies.*
---

## Shared virtual numbers

*US Patent 10,212,286 B2 · Filed 2017, granted 2019 · Exotel · with Karthikeyan Krishnamurthy and Siddharth Ramesh*

At Exotel, we needed to let two people call each other without either of them seeing the other's number. A driver and a rider. A buyer and a seller. A delivery agent and whoever ordered dinner. The obvious answer is a virtual number for every pair. It works. But numbers cost money, and a marketplace has a lot of pairs.

So we stopped treating the number as the address. A call is identified by two things together: who is calling, and which number they dialed. Hundreds of pairs can land on the same number at once, and each call still reaches the right person.

::shared-numbers
::

A second number is only needed when one person is talking to two people at the same time. The pool grows with how busy your busiest person is, not with how many pairs you have. That's most of the idea.

The rest is housekeeping. When a pair is done, their number rests for a while before it is handed out again. A caller the system doesn't recognize is asked for a PIN. If the pool runs dry, it buys another number.

It ended up serving millions of users, and eventually became a patent.

[Read the patent](https://patents.google.com/patent/US10212286B2/en)
