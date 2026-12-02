export type Lesson = {
  id: number
  title: string
  blurb: string
  paragraphs: string[]
  fen: string
  tryPrompt?: string
  tryMoves?: string[]
  success?: string
}

export type Puzzle = {
  id: number
  title: string
  prompt: string
  fen: string
  solutions: string[]
  hint: string
  success: string
  /** Shown when this exact move is legal but not the answer. */
  replies?: Record<string, string>
  mate?: boolean
}

const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'

export const lessons: Lesson[] = [
  {
    id: 1,
    title: 'The board',
    blurb: 'Files, ranks, and the 64 squares.',
    paragraphs: [
      'The board has 64 squares. The rows that go sideways are ranks, numbered 1 to 8. The columns that go forward are files, named a to h.',
      'If you play White, rank 1 is the row closest to you. The corner on your left is a1. The corner on your right is h1.',
      'Light and dark squares take turns. a1 is a dark square.',
    ],
    fen: START,
  },
  {
    id: 2,
    title: 'How the pieces start',
    blurb: 'Where every piece stands at the beginning.',
    paragraphs: [
      'Pawns stand on rank 2. The taller pieces stand on rank 1.',
      'Rooks go in the corners. Knights stand next to the rooks, then the bishops.',
      'The queen stands on her own color. The white queen starts on d1, a light square. The king stands beside her, on e1. Black mirrors this on ranks 7 and 8.',
    ],
    fen: START,
  },
  {
    id: 3,
    title: 'Pawns move forward',
    blurb: 'One square ahead, or two on the first move.',
    paragraphs: [
      'A pawn moves one square straight ahead. It never moves backward or sideways.',
      'The first time a pawn moves, it may go two squares instead of one, if both squares are empty.',
    ],
    fen: '4k3/8/8/8/8/8/4P3/4K3 w - - 0 1',
    tryPrompt: 'This pawn is on e2. Move it to e3, or two squares to e4.',
    tryMoves: ['e2e3', 'e2e4'],
    success: 'Good. That pawn stepped straight ahead.',
  },
  {
    id: 4,
    title: 'Pawns capture on a slant',
    blurb: 'A pawn takes diagonally, not straight ahead.',
    paragraphs: [
      'A pawn does not capture the piece directly in front of it. That piece only blocks the pawn.',
      'A pawn captures one square diagonally forward.',
    ],
    fen: '4k3/8/8/3pp3/4P3/8/8/4K3 w - - 0 1',
    tryPrompt: 'The pawn on e5 blocks you. Capture the pawn on d5.',
    tryMoves: ['e4d5'],
    success: 'Yes. Pawns capture one square diagonally forward.',
  },
  {
    id: 5,
    title: 'The knight',
    blurb: 'An L-shaped jump that hops over pieces.',
    paragraphs: [
      'The knight moves in an L: two squares one way, then one square to the side.',
      'It is the only piece that can jump over other pieces. A knight always lands on a square of the other color.',
    ],
    fen: '4k3/8/8/8/8/8/8/4K1N1 w - - 0 1',
    tryPrompt: 'Move this knight to f3.',
    tryMoves: ['g1f3'],
    success: 'That is the L shape. The knight jumped to f3.',
  },
  {
    id: 6,
    title: 'The bishop',
    blurb: 'Slides on one color for the whole game.',
    paragraphs: [
      'The bishop moves any number of squares on a diagonal, and stops when it reaches another piece.',
      'A bishop stays on one color for the whole game. You start with one light-square bishop and one dark-square bishop.',
    ],
    fen: '4k3/8/8/8/8/8/8/4KB2 w - - 0 1',
    tryPrompt: 'Move this bishop to c4. It stays on light squares.',
    tryMoves: ['f1c4'],
    success: 'The bishop slid along the diagonal to c4.',
  },
  {
    id: 7,
    title: 'The rook',
    blurb: 'Straight lines: ranks and files.',
    paragraphs: [
      'The rook moves any number of squares along a rank or a file. That means straight sideways or straight forward.',
      'It cannot jump. If a piece is in the way, the rook has to stop.',
    ],
    fen: '4k3/8/8/8/8/8/8/R3K3 w - - 0 1',
    tryPrompt: 'Move this rook straight up the a-file to a4.',
    tryMoves: ['a1a4'],
    success: 'Rooks travel in straight lines. a4 is up the file.',
  },
  {
    id: 8,
    title: 'The queen',
    blurb: 'Rook and bishop in one piece.',
    paragraphs: [
      'The queen moves like a rook and a bishop together. She can go any number of squares in a straight line or on a diagonal, if the way is clear.',
      'She is the strongest piece. Do not give her away for a smaller piece.',
    ],
    fen: '4k3/8/8/8/8/8/8/3QK3 w - - 0 1',
    tryPrompt: 'Move the queen to h5.',
    tryMoves: ['d1h5'],
    success: 'The queen can use a diagonal, just like that.',
  },
  {
    id: 9,
    title: 'The king',
    blurb: 'One square any way. Keep him safe.',
    paragraphs: [
      'The king moves one square in any direction: straight or diagonal.',
      'You cannot move your king onto a square where he can be taken. He is not a strong attacker, but if you lose him, you lose the game.',
    ],
    fen: '4k3/8/8/8/8/8/8/4K3 w - - 0 1',
    tryPrompt: 'Move the king one square forward, to e2.',
    tryMoves: ['e1e2'],
    success: 'The king steps one square at a time.',
  },
  {
    id: 10,
    title: 'Check',
    blurb: 'Your king is under attack.',
    paragraphs: [
      'Check means the other side is attacking your king.',
      'You must get out of check on your next move. You are not allowed to stay in check, and you cannot move into check.',
    ],
    fen: '4r1k1/8/8/8/8/8/8/4K3 w - - 0 1',
    tryPrompt: 'The black rook attacks your king down the e-file. Step the king off that file.',
    tryMoves: ['e1d1', 'e1d2', 'e1f1', 'e1f2'],
    success: 'Good. Your king left the line the rook was attacking.',
  },
  {
    id: 11,
    title: 'Three ways out of check',
    blurb: 'Move the king, capture, or block.',
    paragraphs: [
      'There are three ways to get out of check. Move the king to a safe square. Capture the piece that is giving check. Or put one of your pieces between the attacker and your king.',
      'Putting a piece in the way is called blocking. A knight check cannot be blocked, because a knight jumps.',
    ],
    fen: '4r1k1/8/B7/8/8/8/8/4K3 w - - 0 1',
    tryPrompt: 'The rook is checking you. Put the bishop on e2 to block the line.',
    tryMoves: ['a6e2'],
    success: 'The bishop stands between the rook and your king. The check is blocked.',
  },
  {
    id: 12,
    title: 'Checkmate',
    blurb: 'Check, with no way out.',
    paragraphs: [
      'Checkmate means your king is in check and none of the three ways out will save him.',
      'The game ends at once. You do not capture the king. He simply has no safe move.',
    ],
    fen: '6k1/5ppp/8/8/8/8/8/R3K3 w - - 0 1',
    tryPrompt: 'The black king is boxed in by his own pawns. Move the rook to a8.',
    tryMoves: ['a1a8'],
    success: 'Checkmate. The rook attacks the king, and every escape square is taken.',
  },
  {
    id: 13,
    title: 'Castling',
    blurb: 'Tuck the king away and bring a rook in.',
    paragraphs: [
      'Castling is a special move that tucks the king away and brings a rook toward the middle. It counts as one move.',
      'The king moves two squares toward a rook, and that rook jumps to the other side of the king.',
      'You may castle only if the king and that rook have not moved, the squares between them are empty, and the king is not in check, does not pass through check, and does not land in check.',
    ],
    fen: '4k3/8/8/8/8/8/8/4K2R w K - 0 1',
    tryPrompt: 'Move the king two squares toward the rook on h1.',
    tryMoves: ['e1g1'],
    success: 'That is castling. The king went to g1, and the rook jumped to f1.',
  },
  {
    id: 14,
    title: 'En passant',
    blurb: 'A pawn capture that works for one move only.',
    paragraphs: [
      'En passant is a special pawn capture. The name means "in passing."',
      'If an enemy pawn moves two squares and lands right beside your pawn, you may capture it as if it had moved only one square.',
      'You must do it on your next move, or the chance is gone.',
    ],
    fen: '4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1',
    tryPrompt: 'Black just jumped from d7 to d5. Capture that pawn. Yours moves to d6.',
    tryMoves: ['e5d6'],
    success: 'Your pawn moved to d6, and the black pawn came off the board. That is en passant.',
  },
  {
    id: 15,
    title: 'Promotion',
    blurb: 'A pawn that reaches the last rank becomes a new piece.',
    paragraphs: [
      'When a pawn reaches the far side, it becomes a queen, a rook, a bishop, or a knight.',
      'Most of the time, choose a queen. You are allowed to have more than one queen.',
    ],
    fen: '6k1/4P3/8/8/8/8/8/4K3 w - - 0 1',
    tryPrompt: 'Move this pawn to the last rank and turn it into a queen.',
    tryMoves: ['e7e8q'],
    success: 'The pawn is a queen now. That is the usual choice.',
  },
  {
    id: 16,
    title: 'Stalemate',
    blurb: 'No legal move, and the king is not in check. Draw.',
    paragraphs: [
      'Stalemate is a draw. It happens when the side to move is not in check, but has no legal move at all.',
      'Look at the black king. He is not in check, but every square around him is covered. The game is over, and nobody wins.',
      'When you are winning, leave the king one square, or give check. Do not take away every move by accident.',
    ],
    fen: '7k/5Q2/6K1/8/8/8/8/8 b - - 0 1',
  },
  {
    id: 17,
    title: 'Hanging pieces',
    blurb: 'A piece the other side can take for free.',
    paragraphs: [
      'A piece is hanging when the other side can take it and you cannot take their piece back, or you would lose a more valuable piece.',
      'Before you move, look at the piece you are leaving behind. Ask: can they take it for free?',
    ],
    fen: '4k3/8/8/3p4/2B5/8/8/4K3 w - - 0 1',
    tryPrompt: 'Your bishop on c4 is hanging. The pawn on d5 can take it. Take that pawn first.',
    tryMoves: ['c4d5'],
    success: 'You took the pawn, and your bishop is no longer hanging there.',
  },
  {
    id: 18,
    title: 'Count the trade',
    blurb: 'Pawn 1, knight or bishop 3, rook 5, queen 9.',
    paragraphs: [
      'Pieces have a simple value. A pawn is 1. A knight or a bishop is 3. A rook is 5. A queen is 9. The king is not for sale.',
      'If you take a piece worth more than the one you give up, you come out ahead. A free piece is the best trade of all.',
    ],
    fen: '4k3/8/8/8/2n5/8/8/2Q1K3 w - - 0 1',
    tryPrompt: 'This knight is not protected. Take it with your queen.',
    tryMoves: ['c1c4'],
    success: 'A queen for a free knight is a fine trade. You are ahead.',
  },
  {
    id: 19,
    title: 'A simple mate',
    blurb: 'Use the queen, and do not stalemate the king.',
    paragraphs: [
      'A queen and a king together can mate a lone king. Use the queen to cut the king off, one row at a time. Bring your own king close so the queen stays protected.',
      'Do not put your queen next to the enemy king with nothing protecting her. He will take her. And do not take away every square without giving check. That is stalemate.',
    ],
    fen: 'k7/8/K7/8/8/8/2Q5/8 w - - 0 1',
    tryPrompt: 'Move the queen to c8. That checks the king along the top rank.',
    tryMoves: ['c2c8'],
    success: 'Checkmate. Your king stops him from stepping down, and the queen covers the top rank.',
  },
  {
    id: 20,
    title: 'A simple plan',
    blurb: 'Center, pieces out, castle, no hanging pieces.',
    paragraphs: [
      'You do not need a fancy plan to start a game well.',
      'Put a pawn in the center, on e4 or d4. Bring out your knights and bishops. Castle your king. Then line your rooks up, and do not leave a piece hanging.',
    ],
    fen: START,
    tryPrompt: 'Start the plan. Move the pawn to e4.',
    tryMoves: ['e2e4'],
    success: 'The pawn claims space in the center. Next, in a real game, you would bring out a knight or a bishop.',
  },
]

export const puzzles: Puzzle[] = [
  {
    id: 1,
    title: 'Take the free pawn',
    prompt: 'White to move. The pawn on d5 is not protected.',
    fen: '4k3/8/8/3p4/8/8/8/3QK3 w - - 0 1',
    solutions: ['d1d5'],
    hint: 'Your queen looks straight up the d-file. The pawn on d5 is free.',
    success: 'Yes. That pawn was hanging, so the queen took it for free.',
  },
  {
    id: 2,
    title: 'Take the free knight',
    prompt: 'White to move. The knight on c4 is loose.',
    fen: '4k3/8/8/8/2n5/8/8/2Q1K3 w - - 0 1',
    solutions: ['c1c4'],
    hint: 'Your queen can go straight up the c-file and take the knight.',
    success: 'Yes. Nothing was protecting that knight.',
  },
  {
    id: 3,
    title: 'Queen checkmate',
    prompt: 'White to move. Mate the king in one move.',
    fen: '4k3/8/3K4/8/8/8/8/4Q3 w - - 0 1',
    solutions: ['e1e7'],
    hint: 'Slide the queen up the e-file, next to the king. Your king on d6 protects her.',
    success: 'Checkmate. The queen is protected, and the black king has no way out.',
    mate: true,
  },
  {
    id: 4,
    title: 'Rook checkmate',
    prompt: 'White to move. The black king is stuck behind his pawns.',
    fen: '6k1/5ppp/8/8/8/8/8/R3K3 w - - 0 1',
    solutions: ['a1a8'],
    hint: 'A rook on the 8th rank attacks the king along that whole rank.',
    success: 'Checkmate. His own pawns took away the escape squares.',
    mate: true,
  },
  {
    id: 5,
    title: 'Step out of check',
    prompt: 'You are in check from the rook. Get your king to safety.',
    fen: '4k3/8/8/8/8/8/8/4K2r w - - 0 1',
    solutions: ['e1e2', 'e1d2', 'e1f2'],
    hint: 'The rook attacks the whole first rank. Step up, off that rank.',
    success: 'Good. The king left the rank the rook was attacking.',
  },
  {
    id: 6,
    title: 'Capture the checker',
    prompt: 'The queen is giving check, and she is not protected. Take her.',
    fen: '6k1/8/8/8/8/8/5q2/4K3 w - - 0 1',
    solutions: ['e1f2'],
    hint: 'Your king can capture a piece on a neighboring square when nothing protects it.',
    success: 'Yes. You got out of check and won the queen.',
    replies: {
      e1d1: 'You stepped out of check, but the queen was free. Take her.',
    },
  },
  {
    id: 7,
    title: 'Block the check',
    prompt: 'The rook is checking you down the e-file. Block the line.',
    fen: '4r1k1/8/8/8/8/8/8/4K2B w - - 0 1',
    solutions: ['h1e4'],
    hint: 'The bishop on h1 can reach e4, right between the rook and your king.',
    success: 'Good. The bishop blocks the check.',
    replies: {
      e1d1: 'That gets the king out. This time, put the bishop on e4 to block the rook.',
      e1d2: 'That gets the king out. This time, put the bishop on e4 to block the rook.',
      e1f1: 'That gets the king out. This time, put the bishop on e4 to block the rook.',
      e1f2: 'That gets the king out. This time, put the bishop on e4 to block the rook.',
    },
  },
  {
    id: 8,
    title: 'Promote the pawn',
    prompt: 'This pawn can reach the last rank. Turn it into a queen.',
    fen: '6k1/4P3/8/8/8/8/8/4K3 w - - 0 1',
    solutions: ['e7e8q'],
    hint: 'Move the pawn straight ahead one square, then choose the queen.',
    success: 'The pawn is a queen now. That is what you want almost every time.',
    replies: {
      e7e8r: 'A rook is allowed, but the queen is stronger. Promote to a queen.',
      e7e8b: 'A bishop is allowed, but the queen is stronger. Promote to a queen.',
      e7e8n: 'A knight is allowed, but the queen is stronger. Promote to a queen.',
      e1d1: 'Leave the king for now. Move the pawn to the last rank and make it a queen.',
      e1d2: 'Leave the king for now. Move the pawn to the last rank and make it a queen.',
      e1e2: 'Leave the king for now. Move the pawn to the last rank and make it a queen.',
      e1f1: 'Leave the king for now. Move the pawn to the last rank and make it a queen.',
      e1f2: 'Leave the king for now. Move the pawn to the last rank and make it a queen.',
    },
  },
  {
    id: 9,
    title: 'Fork with the knight',
    prompt: 'Attack the king and the rook with one knight move.',
    fen: 'r3k3/8/8/3N4/8/8/8/4K3 w - - 0 1',
    solutions: ['d5c7'],
    hint: 'From d5, the knight can jump to c7. That square looks at both the king and the rook.',
    success: 'That is a fork. The king must get out of check, and then the knight can take the rook.',
  },
  {
    id: 10,
    title: 'Pawn takes on the slant',
    prompt: 'Your pawn can capture. Take the black pawn.',
    fen: '4k3/8/8/3p4/2P5/8/8/4K3 w - - 0 1',
    solutions: ['c4d5'],
    hint: 'Pawns capture one square diagonally forward, not straight ahead.',
    success: 'Yes. Pawns capture on the slant, and that pawn was free.',
    replies: {
      c4c5: 'A pawn cannot capture straight ahead. Take the pawn on d5, diagonally.',
    },
  },
  {
    id: 11,
    title: 'Mate, not stalemate',
    prompt: 'Mate in one move. One queen move is a draw, so look twice.',
    fen: 'k7/8/K7/8/8/8/2Q5/8 w - - 0 1',
    solutions: ['c2c8'],
    hint: 'Check the king along the top rank. Do not move the queen to c7. That takes away every square without giving check.',
    success: 'Checkmate. The king is in check and has nowhere to go.',
    mate: true,
    replies: {
      c2c7: 'That is stalemate. The king is not in check, but he has no move, so the game would be a draw. Check him along the 8th rank instead.',
    },
  },
  {
    id: 12,
    title: 'Take the free rook',
    prompt: 'White to move. The rook on a3 is not protected.',
    fen: '4k3/8/8/8/8/r7/1B6/4K3 w - - 0 1',
    solutions: ['b2a3'],
    hint: 'Your bishop on b2 looks at a3 along the diagonal. The rook is free.',
    success: 'Yes. You took the rook and your bishop is still on the board.',
  },
]
