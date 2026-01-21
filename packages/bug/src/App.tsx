import { useEffect, useRef } from "react";
import { iDraw } from "idraw";

let hasInit = false;

function App() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current && !hasInit) {
      const idraw = new iDraw(ref.current, {
        width: 300 * 2,
        height: 800,
        devicePixelRatio: 1,
      });
      hasInit = true;
      setTimeout(() => {
        idraw.setViewScale({
          scale: 0.5,
          offsetX: -250,
          offsetY: 0
        })
      }, 100)
      idraw.setData({
        elements: [
          {
            name: 'GROUP',
            x: 0,
            y: 0,
            w: 750,
            h: 500,
            uuid: 'xxx',
            type: 'group',
            detail: {
              background: '#fff',
              children: [
                {
                  angle: 0,
                  w: 650,
                  h: 279,
                  x: 50,
                  y: 0,
                  type: "rect",
                  name: "嘉宾卡片背景",
                  detail: {
                    background: '#ddd',
                    borderColor: "rgb(0, 0, 0)",
                  },
                  uuid: "57cc8a8f-bbc1-48a7-b8ec-871cc5c8a932",
                  operations: {},
                },
                {
                  angle: 0,
                  w: 115,
                  h: 115,
                  x: 88.5,
                  y: 2016.5 - 1982,
                  type: "image",
                  name: "嘉宾头像",
                  detail: {
                    src: "https://cdn.panshi.qq.com/public/xiaxian.d80af098.png",
                  },
                  uuid: "00b8ed8e-1260-4aa5-89c1-2c2fb670f09d",
                  operations: {
                    limitRatio: true,
                  },
                },
              ]
            }
          }
        ]
      })
    }
  }, []);

  return <div ref={ref}></div>;
}

export default App;
