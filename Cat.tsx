import React from "react";
export default function Cat() {
  return (
    <svg viewBox="0 0 520 500" className="cat" aria-hidden="true">
      <defs>
        <pattern
          id="plaid"
          width="35"
          height="35"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-20)"
        >
          <rect width="35" height="35" fill="#e09647" />
          <path
            stroke="#a65423"
            opacity=".38"
            strokeWidth="10"
            d="M0 14H35M13 0V35"
          />
          <path stroke="#ffc56d" strokeWidth="3" d="M0 27H35M27 0V35" />
        </pattern>
        <linearGradient id="fur" x2=".3" y2="1">
          <stop stopColor="#ffce60" />
          <stop offset="1" stopColor="#fa8039" />
        </linearGradient>
      </defs>
      <circle
        cx="269"
        cy="258"
        r="202"
        fill="#133959"
        stroke="#24617a"
        strokeWidth="2"
        strokeDasharray="7 10"
      />
      <circle cx="269" cy="258" r="178" fill="#19516b" />
      <g
        stroke="#09142c"
        strokeWidth="9"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <ellipse
          cx="279"
          cy="465"
          rx="154"
          ry="14"
          fill="#08132a"
          stroke="none"
        />
        <g className="float">
          <path fill="none" strokeWidth="53" d="M342 430Q464 441 450 349" />
          <path
            fill="none"
            stroke="#ff983b"
            strokeWidth="36"
            d="M342 430Q464 441 450 349"
          />
          <path
            fill="none"
            stroke="#fff0c6"
            strokeWidth="36"
            d="M450 360L450 349"
          />
          <path
            fill="#9c522a"
            d="M204 416Q148 468 245 458L258 414M310 420Q295 470 376 456L350 408"
          />
          <path
            fill="#f1ae50"
            d="M222 293Q156 325 158 415Q240 454 391 416L361 307Z"
          />
          <path
            fill="url(#plaid)"
            d="M196 305L155 365L228 395L272 323L363 389L409 356L361 294"
          />
          <path
            fill="#0faaa5"
            d="M217 285Q142 258 100 316L145 317L129 345Q169 344 222 306"
          />
          <path fill="#58ebd4" d="M180 272Q170 325 260 334Q365 339 372 284Z" />
          <path fill="#ff786b" d="M260 330L234 390L267 404L292 330" />
          <path
            fill="url(#fur)"
            d="M151 196Q113 116 148 58Q183 59 218 107L321 100Q354 48 383 48Q408 97 391 190L420 210L405 217L422 233Q391 316 268 312Q129 313 118 230Z"
          />
          <path
            fill="#ff8474"
            strokeWidth="5"
            d="M148 97L155 158L186 120ZM376 80L340 128L383 143Z"
          />
          <path
            fill="#fff2cf"
            stroke="none"
            d="M157 267Q168 221 246 232Q275 202 303 234Q377 216 393 258Q360 304 270 307Q197 306 157 267"
          />
          <g fill="#101a32">
            <ellipse cx="333" cy="197" rx="16" ry="24" />
            <circle fill="white" stroke="none" cx="338" cy="188" r="7" />
            <path d="M261 230Q275 226 288 230L275 241Z" />
          </g>
          <path
            fill="#ff786b"
            strokeWidth="6"
            d="M249 252Q273 257 303 249Q277 305 249 252Z"
          />
          <path
            fill="none"
            strokeWidth="6"
            d="M245 251Q267 260 275 240Q284 258 304 248M319 164Q333 152 349 168M383 230L436 218M382 243L433 253"
          />
          <ellipse
            cx="358"
            cy="227"
            rx="16"
            ry="8"
            stroke="none"
            fill="#ff7664"
          />
          <g transform="rotate(9 260 107)">
            <ellipse fill="#c27738" cx="252" cy="36" rx="19" ry="14" />
            <path
              fill="url(#plaid)"
              d="M136 143Q133 36 252 40Q352 38 369 124L403 141Q366 170 310 145L205 144Z"
            />
            <path
              fill="none"
              strokeWidth="5"
              d="M252 42Q299 68 290 112M249 42Q179 70 190 129"
            />
            <path
              fill="#f4b962"
              d="M133 132Q222 94 335 114Q302 168 148 165Q98 161 133 132Z"
            />
            <path
              fill="url(#plaid)"
              d="M331 89Q375 81 393 156Q405 198 358 182Q332 161 331 89Z"
            />
          </g>
          <g transform="rotate(33 181 211)">
            <rect
              x="160"
              y="276"
              width="42"
              height="146"
              rx="17"
              fill="#cf7032"
            />
            <rect
              x="157"
              y="293"
              width="49"
              height="28"
              rx="6"
              fill="#ffcf55"
            />
            <circle cx="181" cy="211" r="91" fill="#ffcf55" />
            <circle cx="181" cy="211" r="73" fill="#87e8ef" strokeWidth="7" />
            <circle cx="181" cy="211" r="51" fill="#fff" />
            <circle cx="191" cy="209" r="37" fill="#132543" />
            <circle cx="190" cy="192" r="13" fill="white" stroke="none" />
            <path
              d="M124 198Q121 174 144 161M237 226L234 236"
              stroke="white"
              fill="none"
            />
          </g>
          <path
            fill="#ffba52"
            d="M176 352Q155 314 126 322Q88 300 80 331Q57 337 73 362Q86 389 124 373Q154 382 176 352Z"
          />
          <path strokeWidth="5" d="M81 331L96 338M76 351L92 356" />
          <path
            fill="#ffb951"
            d="M344 380Q367 343 393 369Q416 403 375 419Q334 424 344 380Z"
          />
          <circle cx="303" cy="365" r="7" />
          <circle cx="303" cy="399" r="7" />
        </g>
      </g>
      {[
        [64, 101],
        [445, 143],
        [457, 293],
        [66, 433],
        [119, 37],
      ].map(([x, y], i) => (
        <path
          key={x}
          transform={
            "translate(" + x + " " + y + ") scale(" + (i % 2 ? 1 : 0.6) + ")"
          }
          fill={i % 2 ? "#ffcf55" : "#79f1df"}
          d="M0 -23Q3 -3 20 0Q3 2 0 23Q-3 2 -20 0Q-3 -3 0 -23"
        />
      ))}
    </svg>
  );
}
