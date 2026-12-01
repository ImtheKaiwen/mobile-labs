# Smart Ticket Manager

Event-driven ticket management with local state.

## Features

- Create with validation and double-tap protection
- Tap for details, long press to delete with confirmation
- Extra feature: title search and status filter

## Screenshots

<img src="../../docs/img/week-05-ticket-manager.png" alt="week-05-ticket-manager" width="240">
<img src="../../docs/img/week-05-ticket-manager-detail.png" alt="week-05-ticket-manager-detail" width="240">

## Test scenarios

Checked automatically on the web build:

| Id | Action | Expected | Result |
| --- | --- | --- | --- |
| T01 | Save with an empty title | Blocked with a message | Passed |
| T02 | Description with spaces only | Not saved | Passed |
| T03 | Double tap on Save | Only one ticket | Passed |
| T04 | Long press, then cancel | Ticket kept | Passed |
| T05 | Long press, then confirm | Ticket removed | Passed |

## Run

```bash
cd week-05/ticket-manager
npm install --legacy-peer-deps
npx expo start
```
