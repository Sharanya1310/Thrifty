import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useGetNewProductsQuery } from "../redux/api/productApiSlice";
import Loader from "./Loader";

// 7-card fan — wider spread
const FAN = [
  { rotate: -32, lift:   0, delay: "0.00s" },
  { rotate: -21, lift:  28, delay: "0.08s" },
  { rotate: -11, lift:  55, delay: "0.16s" },
  { rotate:   0, lift:  80, delay: "0.24s" },
  { rotate:  11, lift:  55, delay: "0.32s" },
  { rotate:  21, lift:  28, delay: "0.40s" },
  { rotate:  32, lift:   0, delay: "0.48s" },
];

const CARD_AURA = [
  { a: "rgba(255,20,147,0.85)",  b: "rgba(200,0,220,0.6)"  },
  { a: "rgba(0,210,100,0.85)",   b: "rgba(0,240,200,0.6)"  },
  { a: "rgba(130,0,255,0.85)",   b: "rgba(60,100,255,0.6)" },
  { a: "rgba(0,200,210,0.85)",   b: "rgba(0,130,255,0.6)"  },
  { a: "rgba(255,90,0,0.85)",    b: "rgba(220,0,50,0.6)"   },
  { a: "rgba(255,200,0,0.85)",   b: "rgba(255,100,0,0.6)"  },
  { a: "rgba(0,150,255,0.85)",   b: "rgba(100,0,255,0.6)"  },
];

const DEMO = [
  { _id: "d1", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80" },
  { _id: "d2", image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400&q=80" },
  { _id: "d3", image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&q=80" },
  { _id: "d4", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80" },
  { _id: "d5", image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&q=80" },
  { _id: "d6", image: "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=400&q=80" },
  { _id: "d7", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80" },
];

const CardAura = ({ aura, animSuffix }) => (
  <div className="absolute inset-0 overflow-hidden rounded-2xl" style={{ background: "#060614" }}>
    <div style={{
      position: "absolute", width: "75%", height: "75%", borderRadius: "50%",
      background: aura.a, filter: "blur(28px)", opacity: 0.9, top: "10%", left: "10%",
      animation: `blobA${animSuffix} 4s ease-in-out infinite alternate`,
    }} />
    <div style={{
      position: "absolute", width: "60%", height: "60%", borderRadius: "50%",
      background: aura.b, filter: "blur(22px)", opacity: 0.75, bottom: "5%", right: "5%",
      animation: `blobB${animSuffix} 5s ease-in-out infinite alternate-reverse`,
    }} />
    <div style={{
      position: "absolute", width: "40%", height: "40%", borderRadius: "50%",
      background: "rgba(255,255,255,0.08)", filter: "blur(18px)", top: "30%", left: "30%",
      animation: `shine${animSuffix} 6s ease-in-out infinite alternate`,
    }} />
  </div>
);

const Header = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const { data: products, isLoading } = useGetNewProductsQuery();
  const displayProducts = products?.length ? products : DEMO;

  const centerIdx = 3; // index of the tallest card (0-based, out of 7)

  return (
    <div className="relative bg-black overflow-hidden" style={{ height: "100vh", minHeight: "600px" }}>

      {/* ambient glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 75% 50% at 50% 35%, rgba(99,102,241,0.10) 0%, transparent 70%)" }}
      />

      {/* ── Headline ── */}
      <div className="absolute inset-x-0 top-0 flex flex-col items-center text-center z-20 pt-24">
        <p className="text-gray-400 text-xs sm:text-sm tracking-widest uppercase mb-4">
          Free shipping if you spend ₹500
        </p>
        <h1
          className="text-white font-extrabold uppercase leading-none tracking-tight mb-7 drop-shadow-lg"
          style={{ fontSize: "clamp(2.2rem, 6.5vw, 5rem)" }}
        >
          FIND YOUR
          <br />
          PERFECT DEAL
        </h1>
        <Link
          to={userInfo ? "/shop" : "/login"}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-10 py-3 rounded-full text-base sm:text-lg transition-colors duration-200 shadow-lg"
        >
          Shop Now
        </Link>
      </div>

      {/* ── 7-card fan ── */}
      {isLoading ? (
        <div className="absolute inset-0 flex items-end justify-center pb-20">
          <Loader />
        </div>
      ) : (
        <div
          className="absolute bottom-0 left-1/2 flex items-end"
          style={{ transform: "translateX(-50%)" }}
        >
          {displayProducts.slice(0, 7).map((product, i) => {
            const f    = FAN[i] || FAN[3];
            const aura = CARD_AURA[i % CARD_AURA.length];
            const s    = i.toString();
            const isCenter = i === centerIdx;
            return (
              <Link
                key={product._id}
                to={`/product/${product._id}`}
                className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl flex-shrink-0 hover:brightness-110 transition-all duration-300"
                style={{
                  width:      `clamp(130px, ${isCenter ? 17 : 15}vw, ${isCenter ? 230 : 205}px)`,
                  height:     `clamp(140px, ${isCenter ? 18 : 16}vw, ${isCenter ? 245 : 218}px)`,
                  marginLeft: i === 0 ? "0" : "clamp(-18px, -1.8vw, -22px)",
                  zIndex:     isCenter ? 10 : i === centerIdx - 1 || i === centerIdx + 1 ? 8 : i === centerIdx - 2 || i === centerIdx + 2 ? 6 : 4,
                  transform:  `rotate(${f.rotate}deg) translateY(-${f.lift}px)`,
                  animation:  `fanIn 0.75s cubic-bezier(0.22,1,0.36,1) ${f.delay} both,
                                fanFloat 4.5s ease-in-out ${f.delay} infinite`,
                }}
              >
                <CardAura aura={aura} animSuffix={s} />
                <img
                  src={product.image}
                  alt={product.name || "product"}
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ mixBlendMode: "luminosity", opacity: 0.85 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              </Link>
            );
          })}
        </div>
      )}

      <style>{`
        @keyframes fanIn {
          from { opacity: 0; transform: rotate(0deg) translateY(140px) scale(0.6); }
          to   { opacity: 1; }
        }
        @keyframes fanFloat {
          0%, 100% { translate: 0 0; }
          50%       { translate: 0 -13px; }
        }
        ${[0,1,2,3,4,5,6].map(n => `
          @keyframes blobA${n} {
            0%   { transform: translate(0%,   0%)   scale(1);    }
            50%  { transform: translate(20%,  25%)  scale(1.15); }
            100% { transform: translate(-10%, 15%)  scale(0.9);  }
          }
          @keyframes blobB${n} {
            0%   { transform: translate(0%,   0%)   scale(1);    }
            50%  { transform: translate(-25%,-20%)  scale(1.2);  }
            100% { transform: translate(15%,  10%)  scale(0.85); }
          }
          @keyframes shine${n} {
            0%   { transform: translate(0%,  0%);  opacity: 0.08; }
            50%  { transform: translate(15%, 20%); opacity: 0.15; }
            100% { transform: translate(-10%,10%); opacity: 0.06; }
          }
        `).join('')}
      `}</style>
    </div>
  );
};

export default Header;
