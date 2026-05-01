import { useState, useEffect } from "react";

const CATEGORIES = [
  { id: "all", label: "All Experiences", icon: "✦" },
  { id: "thrill", label: "Thrills & Action", icon: "⚡" },
  { id: "party", label: "Party & Nightlife", icon: "🍸" },
  { id: "chill", label: "Chill & Wellness", icon: "✨" },
  { id: "food", label: "Food & Drink", icon: "🍷" },
  { id: "culture", label: "Culture & Explore", icon: "🏛" },
  { id: "water", label: "Beach & Water", icon: "🌊" },
];

const ACTIVITIES = [
  { id: 1, title: "Party Boat Cruise", subtitle: "Open bar, DJ, swimming stops", category: "party", location: "Benidorm", price: 45, perPerson: true, duration: "3 hrs", groupMin: 8, image: "https://images.unsplash.com/photo-1514649923863-ceaf75b7ec40?w=600&h=400&fit=crop", tags: ["Bestseller"], rating: 4.8, reviews: 567 },
  { id: 2, title: "Pub Crawl & Club Entry", subtitle: "5 bars, 2 clubs, free shots every stop", category: "party", location: "Benidorm", price: 25, perPerson: true, duration: "5 hrs", groupMin: 6, image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&h=400&fit=crop", tags: ["Nightlife"], rating: 4.3, reviews: 432 },
  { id: 3, title: "Jet Ski Safari", subtitle: "Guided coastal tour, hidden coves", category: "water", location: "Benidorm", price: 70, perPerson: true, duration: "1 hr", groupMin: 2, image: "https://images.unsplash.com/photo-1601024445121-e5b82f020549?w=600&h=400&fit=crop", tags: ["Adrenaline"], rating: 4.5, reviews: 156 },
  { id: 4, title: "Paintball Battle", subtitle: "500 balls, full gear, mountain arena", category: "thrill", location: "Jijona", price: 30, perPerson: true, duration: "2 hrs", groupMin: 8, image: "https://images.unsplash.com/photo-1565799466528-29da498bb63c?w=600&h=400&fit=crop", tags: ["Groups"], rating: 4.4, reviews: 98 },
  { id: 5, title: "Go-Kart Grand Prix", subtitle: "Competitive racing, timed laps, podium ceremony", category: "thrill", location: "Benidorm", price: 35, perPerson: true, duration: "1.5 hrs", groupMin: 6, image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=600&h=400&fit=crop", tags: ["Competition"], rating: 4.6, reviews: 203 },
  { id: 6, title: "Tapas & Wine Tour", subtitle: "6 stops, local guide, hidden gems", category: "food", location: "Alicante City", price: 55, perPerson: true, duration: "3 hrs", groupMin: 4, image: "https://images.unsplash.com/photo-1515443961218-a51367888e4b?w=600&h=400&fit=crop", tags: ["Foodie"], rating: 4.9, reviews: 189 },
  { id: 7, title: "Vineyard & Wine Tasting", subtitle: "Tour, 5 wines, cheese board, sunset views", category: "food", location: "Villena", price: 40, perPerson: true, duration: "4 hrs", groupMin: 4, image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=600&h=400&fit=crop", tags: ["Premium"], rating: 4.8, reviews: 67 },
  { id: 8, title: "Spa & Hammam Day", subtitle: "Turkish bath, massage, rooftop pool", category: "chill", location: "Alicante City", price: 65, perPerson: true, duration: "3 hrs", groupMin: 2, image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&h=400&fit=crop", tags: ["Relaxation"], rating: 4.7, reviews: 145 },
  { id: 9, title: "Coasteering Adventure", subtitle: "Cliff jumping, sea caves, wild swimming", category: "thrill", location: "Jávea", price: 50, perPerson: true, duration: "3 hrs", groupMin: 4, image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&h=400&fit=crop", tags: ["Adventure"], rating: 4.7, reviews: 134 },
  { id: 10, title: "Tabarca Island Trip", subtitle: "Boat ride, snorkelling, island lunch", category: "water", location: "Santa Pola", price: 35, perPerson: true, duration: "5 hrs", groupMin: 2, image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop", tags: ["Island"], rating: 4.8, reviews: 342 },
  { id: 11, title: "Private Chef Experience", subtitle: "Paella masterclass at a villa, unlimited sangria", category: "food", location: "Your Villa", price: 50, perPerson: true, duration: "3 hrs", groupMin: 8, image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600&h=400&fit=crop", tags: ["Private"], rating: 4.9, reviews: 54 },
  { id: 12, title: "Quad Bike Mountain Trail", subtitle: "Off-road through Sierra de Aitana", category: "thrill", location: "Guadalest", price: 60, perPerson: true, duration: "2 hrs", groupMin: 4, image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&h=400&fit=crop", tags: ["Off-road"], rating: 4.6, reviews: 88 },
  { id: 13, title: "Drag Queen Brunch", subtitle: "Bottomless prosecco, live show, games", category: "party", location: "Benidorm", price: 40, perPerson: true, duration: "2.5 hrs", groupMin: 6, image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=600&h=400&fit=crop", tags: ["Hen Fave"], rating: 4.9, reviews: 276 },
  { id: 14, title: "Sunset Sailing & Cava", subtitle: "Private catamaran, cava, canapés, swimming", category: "chill", location: "Alicante Marina", price: 55, perPerson: true, duration: "3 hrs", groupMin: 6, image: "https://images.unsplash.com/photo-1500514966906-fe245eea9344?w=600&h=400&fit=crop", tags: ["Premium"], rating: 4.9, reviews: 198 },
  { id: 15, title: "Castle & Old Town Walking Tour", subtitle: "Santa Bárbara Castle, history, panoramic views", category: "culture", location: "Alicante City", price: 15, perPerson: true, duration: "2 hrs", groupMin: 2, image: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=600&h=400&fit=crop", tags: ["Free views"], rating: 4.7, reviews: 1204 },
];

const StarRating = ({ rating }) => (
  <span style={{ display: "inline-flex", gap: "1px" }}>
    {[1,2,3,4,5].map(i => (
      <span key={i} style={{ color: i <= Math.floor(rating) ? "#d4a574" : "#ddd", fontSize: "11px" }}>★</span>
    ))}
  </span>
);

const ActivityCard = ({ activity, onAdd, onRemove, inBasket, index }) => {
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        borderRadius: "14px",
        overflow: "hidden",
        background: "#fff",
        boxShadow: hover ? "0 8px 32px rgba(0,0,0,0.12)" : "0 1px 4px rgba(0,0,0,0.05)",
        transition: "all 0.35s cubic-bezier(.22,1,.36,1)",
        transform: hover ? "translateY(-3px)" : "none",
        animation: `fadeUp 0.45s ${index * 0.04}s both ease-out`,
        position: "relative",
        border: inBasket ? "2px solid #d4a574" : "2px solid transparent",
      }}
    >
      {activity.tags[0] && (
        <div style={{
          position: "absolute", top: "10px", left: "10px", zIndex: 2,
          background: activity.tags[0] === "Bestseller" ? "linear-gradient(135deg,#d4a574,#c4956a)" :
                     activity.tags[0] === "Hen Fave" ? "linear-gradient(135deg,#e8a0bf,#d4789e)" :
                     "rgba(26,26,26,0.8)",
          color: "#fff", fontSize: "10px", fontWeight: 700, padding: "3px 10px",
          borderRadius: "20px", letterSpacing: "0.8px", textTransform: "uppercase",
          backdropFilter: "blur(4px)",
        }}>
          {activity.tags[0]}
        </div>
      )}
      <div style={{ position: "relative", height: "180px", overflow: "hidden", background: "#f0ebe3" }}>
        <img src={activity.image} alt={activity.title}
          style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s ease",
                   transform: hover ? "scale(1.06)" : "scale(1)" }} />
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, height: "80px",
          background: "linear-gradient(transparent, rgba(0,0,0,0.4))",
        }} />
        <div style={{
          position: "absolute", bottom: "10px", right: "10px",
          background: "rgba(255,255,255,0.95)", backdropFilter: "blur(8px)",
          padding: "4px 10px", borderRadius: "20px",
          fontSize: "14px", fontWeight: 700, color: "#1a1a1a",
          fontFamily: "'Cormorant Garamond', serif",
        }}>
          €{activity.price}<span style={{ fontSize: "10px", fontWeight: 400, color: "#999" }}>/pp</span>
        </div>
      </div>
      <div style={{ padding: "14px 16px 16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "5px", marginBottom: "4px" }}>
          <span style={{ fontSize: "11px", color: "#c4956a" }}>📍</span>
          <span style={{ fontSize: "11px", color: "#a89a8a", fontWeight: 500, letterSpacing: "0.3px" }}>
            {activity.location}
          </span>
          <span style={{ fontSize: "11px", color: "#ccc", margin: "0 2px" }}>·</span>
          <span style={{ fontSize: "11px", color: "#a89a8a" }}>{activity.duration}</span>
        </div>
        <h3 style={{
          margin: "0 0 3px", fontSize: "16px", fontWeight: 600, color: "#1a1a1a",
          fontFamily: "'Cormorant Garamond', serif", lineHeight: 1.2,
        }}>
          {activity.title}
        </h3>
        <p style={{
          margin: "0 0 10px", fontSize: "12.5px", color: "#8a8a8a", lineHeight: 1.4,
          fontFamily: "'Outfit', sans-serif",
        }}>
          {activity.subtitle}
        </p>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <StarRating rating={activity.rating} />
            <span style={{ fontSize: "12px", fontWeight: 600, color: "#1a1a1a" }}>{activity.rating}</span>
            <span style={{ fontSize: "11px", color: "#bbb" }}>({activity.reviews})</span>
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); inBasket ? onRemove(activity.id) : onAdd(activity); }}
            style={{
              padding: "7px 14px", borderRadius: "20px", border: "none", cursor: "pointer",
              fontSize: "12px", fontWeight: 600, fontFamily: "'Outfit', sans-serif",
              transition: "all 0.2s ease",
              background: inBasket ? "#f5f0eb" : "linear-gradient(135deg,#1a1a1a,#2d2118)",
              color: inBasket ? "#c4956a" : "#fff",
            }}
          >
            {inBasket ? "✓ Added" : "+ Add"}
          </button>
        </div>
      </div>
    </div>
  );
};

const BasketPanel = ({ items, groupSize, setGroupSize, onRemove, onClear, onSubmit, showForm, setShowForm }) => {
  const total = items.reduce((sum, i) => sum + i.price, 0);
  const groupTotal = total * groupSize;
  return (
    <div style={{
      background: "#fff", borderRadius: "18px", padding: "24px",
      boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: "1px solid #f0ebe3",
      position: "sticky", top: "90px",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
        <h3 style={{
          margin: 0, fontSize: "18px", fontFamily: "'Cormorant Garamond', serif",
          fontWeight: 700, color: "#1a1a1a",
        }}>
          Your Trip
        </h3>
        {items.length > 0 && (
          <button onClick={onClear} style={{
            background: "none", border: "none", color: "#c4956a", fontSize: "12px",
            cursor: "pointer", fontWeight: 500,
          }}>
            Clear all
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div style={{ textAlign: "center", padding: "30px 10px", color: "#bbb" }}>
          <div style={{ fontSize: "32px", marginBottom: "10px" }}>🎒</div>
          <p style={{ fontSize: "14px", fontFamily: "'Outfit', sans-serif", margin: 0, lineHeight: 1.5 }}>
            Add activities to start<br/>building your itinerary
          </p>
        </div>
      ) : (
        <>
          <div style={{ marginBottom: "16px" }}>
            <label style={{
              fontSize: "12px", fontWeight: 600, color: "#8a8a8a",
              textTransform: "uppercase", letterSpacing: "0.8px",
              fontFamily: "'Outfit', sans-serif", display: "block", marginBottom: "8px",
            }}>
              Group Size
            </label>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <button onClick={() => setGroupSize(Math.max(1, groupSize - 1))}
                style={{
                  width: "32px", height: "32px", borderRadius: "50%", border: "1.5px solid #e0dbd5",
                  background: "#fff", cursor: "pointer", fontSize: "16px", color: "#1a1a1a",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>−</button>
              <span style={{ fontSize: "20px", fontWeight: 700, fontFamily: "'Cormorant Garamond', serif", minWidth: "30px", textAlign: "center" }}>
                {groupSize}
              </span>
              <button onClick={() => setGroupSize(groupSize + 1)}
                style={{
                  width: "32px", height: "32px", borderRadius: "50%", border: "1.5px solid #e0dbd5",
                  background: "#fff", cursor: "pointer", fontSize: "16px", color: "#1a1a1a",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>+</button>
              <span style={{ fontSize: "12px", color: "#aaa", fontFamily: "'Outfit', sans-serif" }}>people</span>
            </div>
          </div>

          <div style={{ borderTop: "1px solid #f0ebe3", paddingTop: "12px" }}>
            {items.map((item, i) => (
              <div key={item.id} style={{
                display: "flex", alignItems: "center", gap: "10px", padding: "10px 0",
                borderBottom: i < items.length - 1 ? "1px solid #f8f5f0" : "none",
                animation: `fadeUp 0.3s ${i * 0.05}s both ease-out`,
              }}>
                <img src={item.image} alt="" style={{
                  width: "44px", height: "44px", borderRadius: "10px", objectFit: "cover",
                }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{
                    margin: 0, fontSize: "13px", fontWeight: 600, color: "#1a1a1a",
                    fontFamily: "'Cormorant Garamond', serif",
                    overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                  }}>{item.title}</p>
                  <p style={{ margin: 0, fontSize: "11px", color: "#aaa" }}>
                    €{item.price} × {groupSize} = €{item.price * groupSize}
                  </p>
                </div>
                <button onClick={() => onRemove(item.id)} style={{
                  background: "none", border: "none", color: "#ccc", cursor: "pointer",
                  fontSize: "16px", padding: "4px",
                }}>✕</button>
              </div>
            ))}
          </div>

          <div style={{
            borderTop: "2px solid #1a1a1a", marginTop: "12px", paddingTop: "14px",
            display: "flex", justifyContent: "space-between", alignItems: "baseline",
          }}>
            <div>
              <p style={{ margin: 0, fontSize: "11px", color: "#999", textTransform: "uppercase", letterSpacing: "0.8px", fontFamily: "'Outfit', sans-serif" }}>
                Group Total
              </p>
              <p style={{ margin: 0, fontSize: "28px", fontWeight: 700, fontFamily: "'Cormorant Garamond', serif", color: "#1a1a1a" }}>
                €{groupTotal}
              </p>
            </div>
            <div style={{ textAlign: "right" }}>
              <p style={{ margin: 0, fontSize: "11px", color: "#999", fontFamily: "'Outfit', sans-serif" }}>Per person</p>
              <p style={{ margin: 0, fontSize: "18px", fontWeight: 600, color: "#c4956a", fontFamily: "'Cormorant Garamond', serif" }}>
                €{total}
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowForm(true)}
            style={{
              width: "100%", padding: "15px", marginTop: "18px", borderRadius: "14px",
              border: "none", cursor: "pointer", fontSize: "14px", fontWeight: 700,
              fontFamily: "'Outfit', sans-serif",
              background: "linear-gradient(135deg, #1a1a1a, #2d2118)",
              color: "#fff", boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
              transition: "transform 0.2s ease",
            }}
            onMouseEnter={e => e.currentTarget.style.transform = "translateY(-1px)"}
            onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
          >
            Get My Itinerary →
          </button>
          <p style={{
            textAlign: "center", fontSize: "11px", color: "#bbb", marginTop: "8px",
            fontFamily: "'Outfit', sans-serif",
          }}>
            We'll send you a full custom plan within 24hrs
          </p>
        </>
      )}
    </div>
  );
};

const RequestForm = ({ items, groupSize, onClose }) => {
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", dates: "", type: "stag", message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const total = items.reduce((s, i) => s + i.price, 0) * groupSize;

  if (submitted) {
    return (
      <div onClick={onClose} style={{
        position: "fixed", inset: 0, zIndex: 1000,
        background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)",
        display: "flex", alignItems: "center", justifyContent: "center", padding: "20px",
      }}>
        <div onClick={e => e.stopPropagation()} style={{
          background: "#fff", borderRadius: "20px", padding: "50px 40px",
          maxWidth: "440px", width: "100%", textAlign: "center",
          animation: "scaleIn 0.3s cubic-bezier(.22,1,.36,1)",
        }}>
          <div style={{ fontSize: "48px", marginBottom: "16px" }}>🎉</div>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "28px", margin: "0 0 10px", color: "#1a1a1a" }}>
            Request Sent!
          </h2>
          <p style={{ color: "#888", fontSize: "15px", lineHeight: 1.6, fontFamily: "'Outfit', sans-serif", margin: "0 0 24px" }}>
            We'll craft your perfect itinerary and send it to <strong style={{color:"#1a1a1a"}}>{formData.email}</strong> within 24 hours.
          </p>
          <button onClick={onClose} style={{
            padding: "14px 32px", borderRadius: "12px", border: "none", cursor: "pointer",
            background: "linear-gradient(135deg,#1a1a1a,#2d2118)", color: "#fff",
            fontSize: "14px", fontWeight: 600, fontFamily: "'Outfit', sans-serif",
          }}>
            Back to Browsing
          </button>
        </div>
      </div>
    );
  }

  return (
    <div onClick={onClose} style={{
      position: "fixed", inset: 0, zIndex: 1000,
      background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)",
      display: "flex", alignItems: "center", justifyContent: "center", padding: "20px",
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: "#fff", borderRadius: "20px", maxWidth: "520px", width: "100%",
        maxHeight: "90vh", overflow: "auto",
        animation: "scaleIn 0.3s cubic-bezier(.22,1,.36,1)",
        boxShadow: "0 25px 60px rgba(0,0,0,0.3)",
      }}>
        <div style={{ padding: "28px 28px 0" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
            <h2 style={{ margin: 0, fontFamily: "'Cormorant Garamond', serif", fontSize: "26px", fontWeight: 700 }}>
              Get Your Itinerary
            </h2>
            <button onClick={onClose} style={{
              background: "#f5f0eb", border: "none", width: "32px", height: "32px",
              borderRadius: "50%", cursor: "pointer", fontSize: "14px",
            }}>✕</button>
          </div>
          <p style={{ color: "#999", fontSize: "13px", fontFamily: "'Outfit', sans-serif", margin: "4px 0 20px" }}>
            {items.length} activities · {groupSize} people · €{total} estimated total
          </p>
        </div>

        <div style={{
          background: "#faf7f2", margin: "0 16px", borderRadius: "12px", padding: "14px 16px",
          display: "flex", gap: "8px", flexWrap: "wrap",
        }}>
          {items.map(item => (
            <div key={item.id} style={{
              display: "flex", alignItems: "center", gap: "6px",
              background: "#fff", borderRadius: "20px", padding: "4px 12px 4px 4px",
              border: "1px solid #ebe6df",
            }}>
              <img src={item.image} alt="" style={{ width: "24px", height: "24px", borderRadius: "50%", objectFit: "cover" }} />
              <span style={{ fontSize: "12px", fontWeight: 500, color: "#1a1a1a", fontFamily: "'Outfit', sans-serif" }}>
                {item.title}
              </span>
            </div>
          ))}
        </div>

        <div style={{ padding: "20px 28px 28px" }}>
          {[
            { label: "Your Name", key: "name", type: "text", placeholder: "e.g. Hannah" },
            { label: "Email", key: "email", type: "email", placeholder: "hannah@email.com" },
            { label: "Phone (optional)", key: "phone", type: "tel", placeholder: "+34 600 000 000" },
            { label: "Preferred Dates", key: "dates", type: "text", placeholder: "e.g. 15-18 July 2026" },
          ].map(field => (
            <div key={field.key} style={{ marginBottom: "14px" }}>
              <label style={{
                display: "block", fontSize: "11px", fontWeight: 600, color: "#8a8a8a",
                textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: "6px",
                fontFamily: "'Outfit', sans-serif",
              }}>{field.label}</label>
              <input
                type={field.type} placeholder={field.placeholder}
                value={formData[field.key]}
                onChange={e => setFormData({...formData, [field.key]: e.target.value})}
                style={{
                  width: "100%", padding: "12px 14px", borderRadius: "10px",
                  border: "1.5px solid #e8e3dc", fontSize: "14px",
                  fontFamily: "'Outfit', sans-serif", outline: "none",
                  transition: "border 0.2s", background: "#faf7f2",
                  boxSizing: "border-box",
                }}
                onFocus={e => e.target.style.borderColor = "#c4956a"}
                onBlur={e => e.target.style.borderColor = "#e8e3dc"}
              />
            </div>
          ))}

          <div style={{ marginBottom: "14px" }}>
            <label style={{
              display: "block", fontSize: "11px", fontWeight: 600, color: "#8a8a8a",
              textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: "6px",
              fontFamily: "'Outfit', sans-serif",
            }}>Trip Type</label>
            <div style={{ display: "flex", gap: "8px" }}>
              {[
                { id: "stag", label: "🎩 Stag Do" },
                { id: "hen", label: "👑 Hen Do" },
                { id: "holiday", label: "☀️ Holiday" },
                { id: "other", label: "🎉 Other" },
              ].map(opt => (
                <button key={opt.id}
                  onClick={() => setFormData({...formData, type: opt.id})}
                  style={{
                    flex: 1, padding: "10px 6px", borderRadius: "10px", cursor: "pointer",
                    border: formData.type === opt.id ? "1.5px solid #c4956a" : "1.5px solid #e8e3dc",
                    background: formData.type === opt.id ? "#fdf5ee" : "#faf7f2",
                    fontSize: "12px", fontWeight: 600, color: "#1a1a1a",
                    fontFamily: "'Outfit', sans-serif", transition: "all 0.2s",
                  }}
                >{opt.label}</button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={{
              display: "block", fontSize: "11px", fontWeight: 600, color: "#8a8a8a",
              textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: "6px",
              fontFamily: "'Outfit', sans-serif",
            }}>Anything else we should know?</label>
            <textarea
              placeholder="Budget range, special requests, mobility needs, surprises..."
              value={formData.message}
              onChange={e => setFormData({...formData, message: e.target.value})}
              rows={3}
              style={{
                width: "100%", padding: "12px 14px", borderRadius: "10px",
                border: "1.5px solid #e8e3dc", fontSize: "14px", resize: "vertical",
                fontFamily: "'Outfit', sans-serif", outline: "none",
                background: "#faf7f2", boxSizing: "border-box",
              }}
              onFocus={e => e.target.style.borderColor = "#c4956a"}
              onBlur={e => e.target.style.borderColor = "#e8e3dc"}
            />
          </div>

          <button
            onClick={() => { if (formData.name && formData.email) setSubmitted(true); }}
            style={{
              width: "100%", padding: "16px", borderRadius: "14px", border: "none",
              cursor: formData.name && formData.email ? "pointer" : "not-allowed",
              background: formData.name && formData.email
                ? "linear-gradient(135deg,#1a1a1a,#2d2118)" : "#e0dbd5",
              color: "#fff", fontSize: "15px", fontWeight: 700,
              fontFamily: "'Outfit', sans-serif",
              boxShadow: formData.name && formData.email ? "0 4px 15px rgba(0,0,0,0.15)" : "none",
              transition: "all 0.2s",
            }}
          >
            Send My Request →
          </button>
          <p style={{
            textAlign: "center", fontSize: "11px", color: "#bbb", marginTop: "8px",
            fontFamily: "'Outfit', sans-serif",
          }}>
            Free & no obligation · We reply within 24 hours
          </p>
        </div>
      </div>
    </div>
  );
};

const MobileBasketBar = ({ count, total, groupSize, onClick }) => {
  if (count === 0) return null;
  return (
    <div
      onClick={onClick}
      style={{
        position: "fixed", bottom: "20px", left: "50%", transform: "translateX(-50%)",
        zIndex: 900, background: "linear-gradient(135deg,#1a1a1a,#2d2118)",
        color: "#fff", borderRadius: "16px", padding: "14px 24px",
        display: "flex", alignItems: "center", gap: "16px", cursor: "pointer",
        boxShadow: "0 8px 30px rgba(0,0,0,0.3)", animation: "fadeUp 0.3s ease-out",
        minWidth: "280px", justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <span style={{
          background: "#c4956a", width: "26px", height: "26px", borderRadius: "50%",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "13px", fontWeight: 700,
        }}>{count}</span>
        <span style={{ fontSize: "14px", fontWeight: 600, fontFamily: "'Outfit', sans-serif" }}>
          View Trip · €{total * groupSize}
        </span>
      </div>
      <span style={{ fontSize: "18px" }}>→</span>
    </div>
  );
};

const MobileBasketDrawer = ({ items, groupSize, setGroupSize, onRemove, onClear, onSubmit, showForm, setShowForm, onClose }) => (
  <div onClick={onClose} style={{
    position: "fixed", inset: 0, zIndex: 950,
    background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)",
  }}>
    <div onClick={e => e.stopPropagation()} style={{
      position: "absolute", bottom: 0, left: 0, right: 0,
      background: "#fff", borderRadius: "20px 20px 0 0",
      maxHeight: "80vh", overflow: "auto", padding: "8px 20px 30px",
      animation: "slideUp 0.3s ease-out",
    }}>
      <div style={{
        width: "36px", height: "4px", background: "#ddd", borderRadius: "2px",
        margin: "8px auto 16px",
      }} />
      <BasketPanel items={items} groupSize={groupSize} setGroupSize={setGroupSize}
        onRemove={onRemove} onClear={onClear} onSubmit={onSubmit}
        showForm={showForm} setShowForm={setShowForm} />
    </div>
  </div>
);

export default function App() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [basket, setBasket] = useState([]);
  const [groupSize, setGroupSize] = useState(10);
  const [showForm, setShowForm] = useState(false);
  const [showMobileBasket, setShowMobileBasket] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const addToBasket = (activity) => {
    if (!basket.find(b => b.id === activity.id)) setBasket([...basket, activity]);
  };
  const removeFromBasket = (id) => setBasket(basket.filter(b => b.id !== id));

  const filtered = ACTIVITIES.filter(a => {
    const catMatch = activeCategory === "all" || a.category === activeCategory;
    const searchMatch = !search || a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.location.toLowerCase().includes(search.toLowerCase()) ||
      a.subtitle.toLowerCase().includes(search.toLowerCase());
    return catMatch && searchMatch;
  });

  const basketTotal = basket.reduce((s, i) => s + i.price, 0);

  return (
    <div style={{ fontFamily: "'Outfit', sans-serif", background: "#faf7f2", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700;800&family=Outfit:wght@300;400;500;600;700&display=swap');
        @keyframes fadeUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
        @keyframes scaleIn { from { opacity:0; transform:scale(0.95); } to { opacity:1; transform:scale(1); } }
        @keyframes slideUp { from { transform:translateY(100%); } to { transform:translateY(0); } }
        * { box-sizing: border-box; }
        body { margin: 0; }
        ::-webkit-scrollbar { width:0; height:0; }
        input::placeholder, textarea::placeholder { color: #c4bdb3; }
      `}</style>

      {/* HERO */}
      <header style={{
        position: "relative", padding: "50px 24px 40px",
        background: "linear-gradient(160deg, #1a1a1a 0%, #2d2118 60%, #3d2c1e 100%)",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", inset: 0, opacity: 0.05,
          backgroundImage: "radial-gradient(circle at 25% 50%, #d4a574 0%, transparent 50%), radial-gradient(circle at 75% 20%, #c4956a 0%, transparent 40%)",
        }} />
        <div style={{ maxWidth: "1100px", margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: "rgba(212,165,116,0.12)", border: "1px solid rgba(212,165,116,0.2)",
            borderRadius: "30px", padding: "5px 14px", marginBottom: "18px",
            animation: "fadeUp 0.4s 0.1s both ease-out",
          }}>
            <span style={{ fontSize: "12px" }}>☀️</span>
            <span style={{ fontSize: "11px", fontWeight: 600, color: "#d4a574", letterSpacing: "1.5px", textTransform: "uppercase" }}>
              Costa Blanca · Alicante Province
            </span>
          </div>
          <h1 style={{
            margin: "0 0 10px", fontSize: "clamp(28px, 5.5vw, 48px)", fontWeight: 800,
            fontFamily: "'Cormorant Garamond', serif", color: "#fff", lineHeight: 1.08,
            animation: "fadeUp 0.4s 0.2s both ease-out",
          }}>
            Build your perfect
            <br />
            <span style={{
              background: "linear-gradient(135deg, #d4a574, #e8c9a0)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>stag, hen & holiday</span> trip
          </h1>
          <p style={{
            margin: "0 0 24px", fontSize: "15px", color: "rgba(255,255,255,0.5)",
            maxWidth: "440px", lineHeight: 1.6, animation: "fadeUp 0.4s 0.3s both ease-out",
          }}>
            Pick your activities, tell us your group size, and we'll craft a full itinerary with bookings, transport, and insider tips.
          </p>
          <div style={{
            display: "flex", background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "12px", padding: "4px", maxWidth: "420px",
            animation: "fadeUp 0.4s 0.4s both ease-out", backdropFilter: "blur(10px)",
          }}>
            <span style={{ padding: "0 12px", fontSize: "16px", opacity: 0.4, display: "flex", alignItems: "center" }}>🔍</span>
            <input type="text" placeholder="Search activities..." value={search}
              onChange={e => setSearch(e.target.value)}
              style={{
                flex: 1, background: "transparent", border: "none", outline: "none",
                padding: "12px 8px", fontSize: "14px", color: "#fff", fontFamily: "'Outfit', sans-serif",
              }} />
          </div>
        </div>
      </header>

      {/* CATEGORIES */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 100,
        background: scrolled ? "rgba(250,247,242,0.95)" : "#faf7f2",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(0,0,0,0.05)" : "none",
        transition: "all 0.3s",
      }}>
        <div style={{
          maxWidth: "1100px", margin: "0 auto", padding: "12px 24px",
          display: "flex", gap: "6px", overflowX: "auto",
        }}>
          {CATEGORIES.map(cat => (
            <button key={cat.id} onClick={() => setActiveCategory(cat.id)}
              style={{
                display: "flex", alignItems: "center", gap: "5px",
                padding: "7px 14px", borderRadius: "22px",
                border: activeCategory === cat.id ? "1.5px solid #c4956a" : "1.5px solid #e0dbd5",
                background: activeCategory === cat.id ? "#c4956a" : "transparent",
                color: activeCategory === cat.id ? "#fff" : "#6a6a6a",
                fontSize: "12px", fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap",
                transition: "all 0.2s", flexShrink: 0, fontFamily: "'Outfit', sans-serif",
              }}>
              <span style={{ fontSize: "14px" }}>{cat.icon}</span>{cat.label}
            </button>
          ))}
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <main style={{
        maxWidth: "1100px", margin: "0 auto", padding: "24px 24px 100px",
        display: "grid", gridTemplateColumns: "1fr 300px", gap: "28px",
        alignItems: "start",
      }}>
        <div>
          <p style={{ margin: "0 0 16px", fontSize: "13px", color: "#a89a8a", fontWeight: 500 }}>
            {filtered.length} experience{filtered.length !== 1 ? "s" : ""} available
          </p>
          {filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 20px", color: "#bbb" }}>
              <div style={{ fontSize: "40px", marginBottom: "12px" }}>🏖</div>
              <p style={{ fontSize: "16px", fontFamily: "'Cormorant Garamond', serif", color: "#1a1a1a", fontWeight: 600 }}>
                No matches found
              </p>
              <p style={{ fontSize: "13px" }}>Try a different filter or search term</p>
            </div>
          ) : (
            <div style={{
              display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "18px",
            }}>
              {filtered.map((a, i) => (
                <ActivityCard key={a.id} activity={a} index={i}
                  inBasket={!!basket.find(b => b.id === a.id)}
                  onAdd={addToBasket} onRemove={removeFromBasket} />
              ))}
            </div>
          )}
        </div>

        {/* DESKTOP BASKET */}
        <div style={{ display: "block" }}>
          <BasketPanel items={basket} groupSize={groupSize} setGroupSize={setGroupSize}
            onRemove={removeFromBasket} onClear={() => setBasket([])}
            showForm={showForm} setShowForm={setShowForm} />
        </div>
      </main>

      {/* B2B BANNER */}
      <section style={{ maxWidth: "1100px", margin: "0 auto 50px", padding: "0 24px" }}>
        <div style={{
          background: "linear-gradient(135deg, #1a1a1a, #2d2118)", borderRadius: "18px",
          padding: "36px 32px", display: "flex", flexWrap: "wrap",
          alignItems: "center", justifyContent: "space-between", gap: "20px",
        }}>
          <div>
            <h3 style={{
              margin: "0 0 6px", fontSize: "20px", fontWeight: 700, color: "#fff",
              fontFamily: "'Cormorant Garamond', serif",
            }}>Run an experience in Alicante?</h3>
            <p style={{ margin: 0, fontSize: "13px", color: "rgba(255,255,255,0.5)", maxWidth: "360px", lineHeight: 1.5 }}>
              Partner with us and get featured to thousands of stag, hen & holiday groups every month.
            </p>
          </div>
          <button style={{
            padding: "13px 26px", background: "linear-gradient(135deg,#d4a574,#c4956a)",
            color: "#fff", border: "none", borderRadius: "12px", fontSize: "13px",
            fontWeight: 700, cursor: "pointer", fontFamily: "'Outfit', sans-serif",
          }}>
            Become a Partner →
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#1a1a1a", padding: "36px 24px", textAlign: "center" }}>
        <p style={{
          fontSize: "20px", fontFamily: "'Cormorant Garamond', serif", fontWeight: 700,
          color: "#fff", margin: "0 0 4px",
        }}>
          Costa Blanca <span style={{ color: "#d4a574" }}>Experiences</span>
        </p>
        <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.35)", margin: "0 0 16px" }}>
          Curated by Hannah & Team · Made with ☀️
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>
          {["About", "Contact", "Partner With Us", "Privacy", "Terms"].map(link => (
            <a key={link} href="#" style={{
              color: "rgba(255,255,255,0.4)", textDecoration: "none", fontSize: "12px",
              transition: "color 0.2s",
            }}
              onMouseEnter={e => e.currentTarget.style.color = "#d4a574"}
              onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.4)"}
            >{link}</a>
          ))}
        </div>
      </footer>

      {/* WHATSAPP FLOATING BUTTON */}
      <a
        href="https://wa.me/34694286619?text=Hey!%20I'm%20interested%20in%20booking%20a%20trip%20to%20Alicante%20🌴"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          position: "fixed",
          bottom: basket.length > 0 ? "80px" : "24px",
          right: "24px",
          zIndex: 800,
          width: "56px",
          height: "56px",
          borderRadius: "50%",
          background: "#25D366",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 4px 14px rgba(37,211,102,0.4)",
          cursor: "pointer",
          transition: "all 0.3s cubic-bezier(.22,1,.36,1)",
          textDecoration: "none",
          animation: "fadeUp 0.5s 0.6s both ease-out",
        }}
        onMouseEnter={e => {
          e.currentTarget.style.transform = "scale(1.1)";
          e.currentTarget.style.boxShadow = "0 6px 20px rgba(37,211,102,0.5)";
          e.currentTarget.querySelector('.wa-tooltip').style.opacity = "1";
          e.currentTarget.querySelector('.wa-tooltip').style.transform = "translateX(0)";
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = "scale(1)";
          e.currentTarget.style.boxShadow = "0 4px 14px rgba(37,211,102,0.4)";
          e.currentTarget.querySelector('.wa-tooltip').style.opacity = "0";
          e.currentTarget.querySelector('.wa-tooltip').style.transform = "translateX(8px)";
        }}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        <div className="wa-tooltip" style={{
          position: "absolute",
          right: "66px",
          background: "#fff",
          color: "#1a1a1a",
          padding: "8px 14px",
          borderRadius: "10px",
          fontSize: "13px",
          fontWeight: 600,
          fontFamily: "'Outfit', sans-serif",
          whiteSpace: "nowrap",
          boxShadow: "0 2px 12px rgba(0,0,0,0.1)",
          opacity: 0,
          transform: "translateX(8px)",
          transition: "all 0.25s ease",
          pointerEvents: "none",
        }}>
          Chat with us! 💬
        </div>
      </a>

      {/* MOBILE BASKET BAR */}
      <MobileBasketBar count={basket.length} total={basketTotal} groupSize={groupSize}
        onClick={() => setShowMobileBasket(true)} />

      {showMobileBasket && (
        <MobileBasketDrawer items={basket} groupSize={groupSize} setGroupSize={setGroupSize}
          onRemove={removeFromBasket} onClear={() => setBasket([])}
          showForm={showForm} setShowForm={setShowForm}
          onClose={() => setShowMobileBasket(false)} />
      )}

      {showForm && (
        <RequestForm items={basket} groupSize={groupSize}
          onClose={() => setShowForm(false)} />
      )}
    </div>
  );
}
