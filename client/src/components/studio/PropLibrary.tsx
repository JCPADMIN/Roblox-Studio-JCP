import { useStudio } from "@/lib/stores/useStudio";
import { Building2, Home, Zap, Trees, ChevronDown, ChevronRight, Truck } from "lucide-react";
import { useState, useRef } from "react";

interface PropPart {
  type: "cube" | "sphere" | "cylinder" | "wedge" | "cone" | "torus" | "platform";
  position: [number, number, number];
  scale: [number, number, number];
  color: string;
  name: string;
}

interface Prop {
  id: string;
  name: string;
  description: string;
  parts: PropPart[];
}

const PROP_LIBRARY: Record<string, Prop[]> = {
  architecture: [
    {
      id: "brick-wall",
      name: "Brick Wall",
      description: "Detailed brick wall with mortar lines",
      parts: [
        // Main wall
        { type: "cube", position: [0, 0, 0], scale: [4, 3, 0.4], color: "#A0522D", name: "BrickLayer1" },
        // Mortar lines horizontal
        { type: "cube", position: [0, 1, -0.2], scale: [4, 0.08, 0.4], color: "#888888", name: "MortarH1" },
        { type: "cube", position: [0, 2, -0.2], scale: [4, 0.08, 0.4], color: "#888888", name: "MortarH2" },
        // Mortar line vertical (decorative)
        { type: "cube", position: [-1.5, 0.5, -0.2], scale: [0.05, 3, 0.4], color: "#888888", name: "MortarV1" },
        { type: "cube", position: [0, 0.5, -0.2], scale: [0.05, 3, 0.4], color: "#888888", name: "MortarV2" },
        { type: "cube", position: [1.5, 0.5, -0.2], scale: [0.05, 3, 0.4], color: "#888888", name: "MortarV3" }
      ]
    },
    {
      id: "stone-column",
      name: "Stone Pillar",
      description: "Grand stone column with base and capital",
      parts: [
        // Base platform
        { type: "cube", position: [0, 0, 0], scale: [1.3, 0.4, 1.3], color: "#B0B0B0", name: "BasePlatform" },
        // Base decorative ring
        { type: "torus", position: [0, 0.5, 0], scale: [0.7, 0.15, 0.7], color: "#A0A0A0", name: "BaseRing" },
        // Main column shaft
        { type: "cylinder", position: [0, 2.5, 0], scale: [0.65, 4.5, 0.65], color: "#D3D3D3", name: "ColumnShaft" },
        // Capital (top)
        { type: "cube", position: [0, 4.8, 0], scale: [1.1, 0.5, 1.1], color: "#A9A9A9", name: "Capital" },
        // Top decorative ring
        { type: "torus", position: [0, 5.2, 0], scale: [0.7, 0.15, 0.7], color: "#999999", name: "TopRing" }
      ]
    },
    {
      id: "arched-window",
      name: "Arched Window",
      description: "Beautiful arched window with stone frame",
      parts: [
        // Stone frame
        { type: "cube", position: [0, 0, -0.1], scale: [2.5, 3, 0.3], color: "#A9A9A9", name: "Frame" },
        // Arch decoration at top
        { type: "cube", position: [0, 1.8, -0.1], scale: [0.15, 0.4, 0.3], color: "#A9A9A9", name: "Keystone" },
        // Window panes (left)
        { type: "cube", position: [-0.6, 0.5, 0.05], scale: [0.9, 1.5, 0.1], color: "#87CEEB", name: "PaneLeft" },
        // Window panes (right)
        { type: "cube", position: [0.6, 0.5, 0.05], scale: [0.9, 1.5, 0.1], color: "#87CEEB", name: "PaneRight" },
        // Window divider
        { type: "cube", position: [0, 0.5, 0.05], scale: [0.08, 1.6, 0.1], color: "#666666", name: "Divider" }
      ]
    },
    {
      id: "wooden-door",
      name: "Wooden Door",
      description: "Ornate wooden door with handle",
      parts: [
        // Door frame
        { type: "cube", position: [0, 0, -0.15], scale: [1.1, 3, 0.15], color: "#654321", name: "Frame" },
        // Door panel
        { type: "cube", position: [0, 0, 0], scale: [1, 2.8, 0.2], color: "#8B4513", name: "Panel" },
        // Door handle
        { type: "cube", position: [0.4, 0.8, 0.15], scale: [0.15, 0.1, 0.1], color: "#DAA520", name: "Handle" },
        // Door detail lines
        { type: "cube", position: [0, 1.2, 0.15], scale: [0.7, 0.02, 0.02], color: "#5C2E0A", name: "DetailLine1" },
        { type: "cube", position: [0, -0.5, 0.15], scale: [0.7, 0.02, 0.02], color: "#5C2E0A", name: "DetailLine2" }
      ]
    }
  ],
  furniture: [
    {
      id: "wooden-chair",
      name: "Wooden Chair",
      description: "Comfortable dining chair with padded seat",
      parts: [
        // Front legs
        { type: "cube", position: [-0.4, 0.4, -0.3], scale: [0.25, 0.8, 0.25], color: "#654321", name: "FrontLegL" },
        { type: "cube", position: [0.4, 0.4, -0.3], scale: [0.25, 0.8, 0.25], color: "#654321", name: "FrontLegR" },
        // Back legs (taller)
        { type: "cube", position: [-0.4, 0.8, 0.3], scale: [0.25, 1.5, 0.25], color: "#654321", name: "BackLegL" },
        { type: "cube", position: [0.4, 0.8, 0.3], scale: [0.25, 1.5, 0.25], color: "#654321", name: "BackLegR" },
        // Seat support rails
        { type: "cube", position: [0, 0.7, 0], scale: [0.8, 0.1, 0.7], color: "#5C2E0A", name: "SeatRail" },
        // Seat (padded cushion)
        { type: "cube", position: [0, 1.0, 0], scale: [1, 0.15, 0.75], color: "#C41E3A", name: "Seat" },
        // Backrest support
        { type: "cube", position: [0, 1.6, 0.25], scale: [0.1, 0.8, 0.8], color: "#654321", name: "BackSupport" },
        // Backrest slats
        { type: "cube", position: [0, 1.8, -0.05], scale: [0.8, 0.08, 0.15], color: "#654321", name: "BackSlat1" },
        { type: "cube", position: [0, 2.2, 0.15], scale: [0.8, 0.08, 0.15], color: "#654321", name: "BackSlat2" }
      ]
    },
    {
      id: "dining-table",
      name: "Dining Table",
      description: "Elegant dining table with carved legs",
      parts: [
        // Front left leg with detail
        { type: "cube", position: [-1.6, 0.6, -1.2], scale: [0.35, 1.2, 0.35], color: "#654321", name: "LegFL" },
        { type: "cube", position: [-1.6, 0.4, -1.2], scale: [0.5, 0.2, 0.5], color: "#5C2E0A", name: "LegFLBase" },
        // Front right leg
        { type: "cube", position: [1.6, 0.6, -1.2], scale: [0.35, 1.2, 0.35], color: "#654321", name: "LegFR" },
        { type: "cube", position: [1.6, 0.4, -1.2], scale: [0.5, 0.2, 0.5], color: "#5C2E0A", name: "LegFRBase" },
        // Back left leg
        { type: "cube", position: [-1.6, 0.6, 1.2], scale: [0.35, 1.2, 0.35], color: "#654321", name: "LegBL" },
        { type: "cube", position: [-1.6, 0.4, 1.2], scale: [0.5, 0.2, 0.5], color: "#5C2E0A", name: "LegBLBase" },
        // Back right leg
        { type: "cube", position: [1.6, 0.6, 1.2], scale: [0.35, 1.2, 0.35], color: "#654321", name: "LegBR" },
        { type: "cube", position: [1.6, 0.4, 1.2], scale: [0.5, 0.2, 0.5], color: "#5C2E0A", name: "LegBRBase" },
        // Tabletop
        { type: "cube", position: [0, 1.4, 0], scale: [3.5, 0.3, 2], color: "#8B6914", name: "Tabletop" },
        // Edge trim
        { type: "cube", position: [0, 1.6, 0], scale: [3.6, 0.08, 2.05], color: "#654321", name: "EdgeTrim" }
      ]
    },
    {
      id: "sofa",
      name: "Sofa",
      description: "Plush sectional sofa with cushions",
      parts: [
        // Base frame
        { type: "cube", position: [0, 0.3, 0], scale: [4, 0.6, 1.2], color: "#2C2C2C", name: "BaseFrame" },
        // Seat cushions
        { type: "cube", position: [-1.2, 0.8, 0], scale: [1.5, 0.5, 1.1], color: "#6B4C3A", name: "CushionL" },
        { type: "cube", position: [0, 0.8, 0], scale: [1.6, 0.5, 1.1], color: "#6B4C3A", name: "CushionC" },
        { type: "cube", position: [1.2, 0.8, 0], scale: [1.5, 0.5, 1.1], color: "#6B4C3A", name: "CushionR" },
        // Back cushions
        { type: "cube", position: [-1.2, 1.6, -0.3], scale: [1.5, 0.7, 0.6], color: "#7D5A54", name: "BackL" },
        { type: "cube", position: [0, 1.6, -0.3], scale: [1.6, 0.7, 0.6], color: "#7D5A54", name: "BackC" },
        { type: "cube", position: [1.2, 1.6, -0.3], scale: [1.5, 0.7, 0.6], color: "#7D5A54", name: "BackR" },
        // Armrests
        { type: "cube", position: [-2.2, 1, -0.2], scale: [0.5, 0.8, 0.8], color: "#654321", name: "ArmL" },
        { type: "cube", position: [2.2, 1, -0.2], scale: [0.5, 0.8, 0.8], color: "#654321", name: "ArmR" }
      ]
    },
    {
      id: "elegant-bed",
      name: "Four-Poster Bed",
      description: "Luxurious bed with posts and canopy",
      parts: [
        // Posts
        { type: "cube", position: [-1.2, 1, -1.2], scale: [0.25, 2, 0.25], color: "#654321", name: "PostBL" },
        { type: "cube", position: [1.2, 1, -1.2], scale: [0.25, 2, 0.25], color: "#654321", name: "PostBR" },
        { type: "cube", position: [-1.2, 1, 1.2], scale: [0.25, 2, 0.25], color: "#654321", name: "PostFL" },
        { type: "cube", position: [1.2, 1, 1.2], scale: [0.25, 2, 0.25], color: "#654321", name: "PostFR" },
        // Bed frame base
        { type: "cube", position: [0, 0.4, 0], scale: [2.5, 0.8, 2.5], color: "#5C2E0A", name: "FrameBase" },
        // Mattress
        { type: "cube", position: [0, 1.2, 0], scale: [2.3, 0.4, 2.3], color: "#DC143C", name: "Mattress" },
        // Top fabric/canopy frame
        { type: "cube", position: [0, 2.2, 0], scale: [2.6, 0.1, 2.6], color: "#8B0000", name: "CanopyTop" },
        // Pillow
        { type: "cube", position: [0, 1.6, -0.8], scale: [1.8, 0.25, 0.5], color: "#FFFACD", name: "Pillow" }
      ]
    }
  ],
  decoration: [
    {
      id: "bookshelf",
      name: "Library Bookshelf",
      description: "Tall bookshelf with multiple shelves",
      parts: [
        // Frame
        { type: "cube", position: [-0.95, 1.2, 0], scale: [0.2, 2.4, 0.4], color: "#654321", name: "LeftFrame" },
        { type: "cube", position: [0.95, 1.2, 0], scale: [0.2, 2.4, 0.4], color: "#654321", name: "RightFrame" },
        // Shelves
        { type: "cube", position: [0, 0.3, 0], scale: [1.9, 0.12, 0.35], color: "#8B4513", name: "Shelf1" },
        { type: "cube", position: [0, 0.9, 0], scale: [1.9, 0.12, 0.35], color: "#8B4513", name: "Shelf2" },
        { type: "cube", position: [0, 1.5, 0], scale: [1.9, 0.12, 0.35], color: "#8B4513", name: "Shelf3" },
        { type: "cube", position: [0, 2.1, 0], scale: [1.9, 0.12, 0.35], color: "#8B4513", name: "Shelf4" },
        // Books (decorative)
        { type: "cube", position: [-0.5, 0.5, 0.05], scale: [0.3, 0.4, 0.2], color: "#FF0000", name: "BookR" },
        { type: "cube", position: [0, 0.5, 0.05], scale: [0.3, 0.5, 0.2], color: "#0000FF", name: "BookB" },
        { type: "cube", position: [0.5, 0.5, 0.05], scale: [0.3, 0.45, 0.2], color: "#FFD700", name: "BookY" }
      ]
    },
    {
      id: "fountain",
      name: "Marble Fountain",
      description: "Decorative fountain with water basin",
      parts: [
        // Base platform
        { type: "cube", position: [0, 0.2, 0], scale: [1.6, 0.3, 1.6], color: "#B0C4DE", name: "BasePlat" },
        // Main basin
        { type: "cylinder", position: [0, 0.8, 0], scale: [1, 0.5, 1], color: "#87CEEB", name: "Basin" },
        // Support column
        { type: "cylinder", position: [0, 1.3, 0], scale: [0.4, 1, 0.4], color: "#D3D3D3", name: "Column" },
        // Top decorative sphere
        { type: "sphere", position: [0, 2.2, 0], scale: [0.6, 0.6, 0.6], color: "#FFFFFF", name: "Sphere" },
        // Torus ring
        { type: "torus", position: [0, 0.95, 0], scale: [0.8, 0.15, 0.8], color: "#A9A9A9", name: "Ring" }
      ]
    },
    {
      id: "potted-plant",
      name: "Potted Plant",
      description: "Decorative flowering plant",
      parts: [
        // Pot
        { type: "cube", position: [0, 0.4, 0], scale: [0.7, 0.6, 0.7], color: "#CD853F", name: "Pot" },
        // Pot rim
        { type: "torus", position: [0, 0.75, 0], scale: [0.4, 0.1, 0.4], color: "#DAA520", name: "PotRim" },
        // Soil
        { type: "cube", position: [0, 0.95, 0], scale: [0.6, 0.15, 0.6], color: "#8B7355", name: "Soil" },
        // Plant (cone shape)
        { type: "cone", position: [0, 1.6, 0], scale: [0.5, 1.2, 0.5], color: "#228B22", name: "Leaves" },
        // Flowers (spheres)
        { type: "sphere", position: [-0.2, 1.9, -0.15], scale: [0.2, 0.2, 0.2], color: "#FF1493", name: "Flower1" },
        { type: "sphere", position: [0.25, 2, 0.1], scale: [0.2, 0.2, 0.2], color: "#FF69B4", name: "Flower2" },
        { type: "sphere", position: [0, 2.15, 0.2], scale: [0.2, 0.2, 0.2], color: "#FF1493", name: "Flower3" }
      ]
    },
    {
      id: "chandelier",
      name: "Crystal Chandelier",
      description: "Elegant hanging chandelier",
      parts: [
        // Ceiling mount
        { type: "cube", position: [0, 0, 0], scale: [0.3, 0.2, 0.3], color: "#DAA520", name: "Mount" },
        // Chain (cylinder)
        { type: "cylinder", position: [0, -0.8, 0], scale: [0.08, 1.5, 0.08], color: "#C0C0C0", name: "Chain" },
        // Main body
        { type: "cube", position: [0, -1.5, 0], scale: [0.6, 0.4, 0.6], color: "#DAA520", name: "Body" },
        // Main ring
        { type: "torus", position: [0, -1.3, 0], scale: [0.5, 0.12, 0.5], color: "#DAA520", name: "Ring" },
        // Candles/crystals
        { type: "cube", position: [-0.35, -0.9, 0], scale: [0.1, 0.6, 0.1], color: "#FFE4B5", name: "Candle1" },
        { type: "cube", position: [0.35, -0.9, 0], scale: [0.1, 0.6, 0.1], color: "#FFE4B5", name: "Candle2" },
        { type: "cube", position: [0, -0.85, -0.35], scale: [0.1, 0.5, 0.1], color: "#FFE4B5", name: "Candle3" },
        { type: "cube", position: [0, -0.85, 0.35], scale: [0.1, 0.5, 0.1], color: "#FFE4B5", name: "Candle4" }
      ]
    },
    {
      id: "mirror",
      name: "Wall Mirror",
      description: "Ornate framed mirror",
      parts: [
        // Outer frame
        { type: "cube", position: [0, 0, -0.1], scale: [1.5, 2, 0.2], color: "#DAA520", name: "Frame" },
        // Mirror glass
        { type: "cube", position: [0, 0, 0.05], scale: [1.3, 1.8, 0.08], color: "#F0F8FF", name: "Glass" },
        // Decorative corners
        { type: "cube", position: [-0.7, 0.85, -0.15], scale: [0.25, 0.25, 0.25], color: "#DAA520", name: "CornerTL" },
        { type: "cube", position: [0.7, 0.85, -0.15], scale: [0.25, 0.25, 0.25], color: "#DAA520", name: "CornerTR" },
        { type: "cube", position: [-0.7, -0.85, -0.15], scale: [0.25, 0.25, 0.25], color: "#DAA520", name: "CornerBL" },
        { type: "cube", position: [0.7, -0.85, -0.15], scale: [0.25, 0.25, 0.25], color: "#DAA520", name: "CornerBR" }
      ]
    }
  ],
  interactive: [
    {
      id: "trophy",
      name: "Victory Trophy",
      description: "Golden championship trophy",
      parts: [
        // Pedestal base
        { type: "cube", position: [0, 0.3, 0], scale: [1, 0.5, 1], color: "#2F4F4F", name: "Base" },
        // Base decorative ring
        { type: "torus", position: [0, 0.65, 0], scale: [0.6, 0.12, 0.6], color: "#696969", name: "BaseRing" },
        // Column
        { type: "cylinder", position: [0, 1.2, 0], scale: [0.25, 1, 0.25], color: "#DAA520", name: "Column" },
        // Cup bowl
        { type: "cube", position: [0, 2.1, 0], scale: [0.7, 0.5, 0.7], color: "#FFD700", name: "Cup" },
        // Cup handles
        { type: "cube", position: [-0.5, 1.95, 0], scale: [0.2, 0.4, 0.15], color: "#FFD700", name: "HandleL" },
        { type: "cube", position: [0.5, 1.95, 0], scale: [0.2, 0.4, 0.15], color: "#FFD700", name: "HandleR" },
        // Top star/ornament
        { type: "cone", position: [0, 2.7, 0], scale: [0.4, 0.5, 0.4], color: "#FFD700", name: "Top" }
      ]
    },
    {
      id: "statue",
      name: "Marble Statue",
      description: "Classical sculpture",
      parts: [
        // Base platform
        { type: "cube", position: [0, 0.3, 0], scale: [1.2, 0.4, 1.2], color: "#B0C4DE", name: "BasePlat" },
        // Pedestal
        { type: "cube", position: [0, 1, 0], scale: [0.7, 1, 0.7], color: "#D3D3D3", name: "Pedestal" },
        // Statue legs
        { type: "cube", position: [0, 1.8, 0], scale: [0.4, 0.8, 0.35], color: "#F5F5F5", name: "Legs" },
        // Statue torso
        { type: "cube", position: [0, 2.6, 0], scale: [0.5, 0.9, 0.3], color: "#F5F5F5", name: "Torso" },
        // Statue head
        { type: "sphere", position: [0, 3.4, 0], scale: [0.35, 0.4, 0.35], color: "#F5F5F5", name: "Head" },
        // Arms (decorative)
        { type: "cube", position: [-0.35, 2.5, 0], scale: [0.2, 0.6, 0.2], color: "#F5F5F5", name: "ArmL" },
        { type: "cube", position: [0.35, 2.5, 0], scale: [0.2, 0.6, 0.2], color: "#F5F5F5", name: "ArmR" }
      ]
    },
    {
      id: "arcade-machine",
      name: "Arcade Cabinet",
      description: "Retro arcade game machine",
      parts: [
        // Base
        { type: "cube", position: [0, 0.5, 0], scale: [0.8, 1, 0.6], color: "#1a1a2e", name: "Base" },
        // Screen surround
        { type: "cube", position: [0, 1.8, 0.25], scale: [0.7, 1.2, 0.3], color: "#0f3460", name: "Screen" },
        // Screen display
        { type: "cube", position: [0, 1.8, 0.3], scale: [0.5, 0.9, 0.1], color: "#00FF00", name: "Display" },
        // Control panel
        { type: "cube", position: [0, 1, 0.25], scale: [0.6, 0.4, 0.25], color: "#2C2C2C", name: "Controls" },
        // Joystick
        { type: "cylinder", position: [-0.15, 1.3, 0.3], scale: [0.08, 0.3, 0.08], color: "#DAA520", name: "Joystick" },
        // Buttons
        { type: "sphere", position: [0.15, 1.25, 0.32], scale: [0.12, 0.08, 0.12], color: "#FF0000", name: "ButtonRed" },
        { type: "sphere", position: [0.15, 1.4, 0.32], scale: [0.12, 0.08, 0.12], color: "#0000FF", name: "ButtonBlue" },
        // Top marquee
        { type: "cube", position: [0, 2.6, 0.2], scale: [0.75, 0.3, 0.25], color: "#FFD700", name: "Marquee" }
      ]
    }
  ],
  vehicles: [
    {
      id: "sports-car",
      name: "Sports Car",
      description: "Fast red sports car with sleek design",
      parts: [
        // Main body
        { type: "cube", position: [0, 0.8, 0], scale: [2, 1.2, 4], color: "#FF0000", name: "Body" },
        // Hood/bonnet
        { type: "cube", position: [0, 1.1, -1.5], scale: [1.8, 0.4, 1.2], color: "#DD0000", name: "Hood" },
        // Windshield
        { type: "cube", position: [0, 1.3, -0.8], scale: [1.6, 0.6, 0.3], color: "#87CEEB", name: "Windshield" },
        // Rear window
        { type: "cube", position: [0, 1.2, 1.2], scale: [1.5, 0.5, 0.3], color: "#87CEEB", name: "RearWindow" },
        // Door left
        { type: "cube", position: [-1, 0.9, 0.2], scale: [0.3, 0.8, 1.2], color: "#CC0000", name: "DoorL" },
        // Door right
        { type: "cube", position: [1, 0.9, 0.2], scale: [0.3, 0.8, 1.2], color: "#CC0000", name: "DoorR" },
        // Front left wheel
        { type: "cylinder", position: [-0.8, 0.4, -0.8], scale: [0.4, 0.3, 0.4], color: "#333333", name: "WheelFL" },
        // Front right wheel
        { type: "cylinder", position: [0.8, 0.4, -0.8], scale: [0.4, 0.3, 0.4], color: "#333333", name: "WheelFR" },
        // Rear left wheel
        { type: "cylinder", position: [-0.8, 0.4, 1.2], scale: [0.5, 0.35, 0.5], color: "#222222", name: "WheelRL" },
        // Rear right wheel
        { type: "cylinder", position: [0.8, 0.4, 1.2], scale: [0.5, 0.35, 0.5], color: "#222222", name: "WheelRR" },
        // Headlights
        { type: "sphere", position: [-0.6, 1.0, -1.9], scale: [0.2, 0.2, 0.15], color: "#FFFF00", name: "HeadlightL" },
        { type: "sphere", position: [0.6, 1.0, -1.9], scale: [0.2, 0.2, 0.15], color: "#FFFF00", name: "HeadlightR" },
        // Rear bumper
        { type: "cube", position: [0, 0.6, 1.8], scale: [2.1, 0.3, 0.2], color: "#333333", name: "BumperRear" }
      ]
    },
    {
      id: "truck",
      name: "Pickup Truck",
      description: "Heavy-duty cargo truck",
      parts: [
        // Cab (front part)
        { type: "cube", position: [-0.3, 1, -1.5], scale: [1.6, 1.4, 1.8], color: "#1a4d8f", name: "Cab" },
        // Truck bed (cargo area)
        { type: "cube", position: [0.2, 0.8, 1.2], scale: [2, 1, 3], color: "#8B4513", name: "Bed" },
        // Windshield
        { type: "cube", position: [-0.3, 1.4, -0.9], scale: [1.4, 0.6, 0.2], color: "#87CEEB", name: "Windshield" },
        // Bumper
        { type: "cube", position: [-0.3, 0.5, -2], scale: [1.8, 0.4, 0.2], color: "#444444", name: "BumperFront" },
        // Front left wheel
        { type: "cylinder", position: [-0.8, 0.5, -1], scale: [0.5, 0.4, 0.5], color: "#222222", name: "WheelFL" },
        // Front right wheel
        { type: "cylinder", position: [0.2, 0.5, -1], scale: [0.5, 0.4, 0.5], color: "#222222", name: "WheelFR" },
        // Rear left wheel (dual)
        { type: "cylinder", position: [-0.8, 0.5, 1.5], scale: [0.6, 0.4, 0.6], color: "#111111", name: "WheelRL" },
        // Rear right wheel (dual)
        { type: "cylinder", position: [0.2, 0.5, 1.5], scale: [0.6, 0.4, 0.6], color: "#111111", name: "WheelRR" },
        // Side mirror left
        { type: "cube", position: [-0.85, 1.3, -1.5], scale: [0.2, 0.3, 0.2], color: "#555555", name: "MirrorL" },
        // Side mirror right
        { type: "cube", position: [0.25, 1.3, -1.5], scale: [0.2, 0.3, 0.2], color: "#555555", name: "MirrorR" }
      ]
    }
  ]
};

const CATEGORIES = [
  { id: "architecture", label: "Architecture", icon: Building2 },
  { id: "furniture", label: "Furniture", icon: Home },
  { id: "decoration", label: "Decoration", icon: Trees },
  { id: "interactive", label: "Interactive", icon: Zap },
  { id: "vehicles", label: "Vehicles", icon: Truck }
];

export function PropLibrary() {
  const { addPropGroup } = useStudio();
  const [expandedCategory, setExpandedCategory] = useState<string>("furniture");
  const [searchQuery, setSearchQuery] = useState("");

  const handleAddProp = (prop: Prop) => {
    console.log("Adding composite prop:", prop.name);
    addPropGroup(prop.parts);
  };

  const currentProps = PROP_LIBRARY[expandedCategory] || [];
  const filteredProps = currentProps.filter(prop =>
    prop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    prop.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-3 border-b border-gray-700 bg-gray-900 flex-shrink-0">
        <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Prop Library</h2>
        <input
          type="text"
          placeholder="Search props..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-2 py-1.5 bg-gray-700 border border-gray-600 rounded text-xs text-gray-300 placeholder-gray-500 focus:outline-none focus:border-blue-500"
        />
      </div>

      {/* Categories */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-2">
          {CATEGORIES.map((category) => {
            const Icon = category.icon;
            const isExpanded = expandedCategory === category.id;
            const catProps = PROP_LIBRARY[category.id] || [];

            return (
              <div key={category.id} className="mb-3">
                <button
                  onClick={() => setExpandedCategory(isExpanded ? "" : category.id)}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded hover:bg-gray-700 transition text-gray-300 text-sm font-semibold"
                >
                  <ChevronDown
                    className={`w-4 h-4 transition ${isExpanded ? "" : "-rotate-90"}`}
                  />
                  <Icon className="w-4 h-4" />
                  {category.label}
                  <span className="ml-auto text-xs text-gray-500">({catProps.length})</span>
                </button>

                {isExpanded && (
                  <div className="mt-2 space-y-1.5 pl-2">
                    {filteredProps.length > 0 ? (
                      filteredProps.map((prop) => (
                        <div key={prop.id} className="relative group">
                          <button
                            onClick={() => handleAddProp(prop)}
                            className="w-full text-left px-3 py-2 rounded bg-gray-700/50 hover:bg-gray-600 text-gray-300 text-xs transition"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex-1">
                                <div className="font-semibold text-gray-200">{prop.name}</div>
                                <div className="text-gray-400 text-xs">{prop.description}</div>
                                <div className="text-gray-500 text-xs mt-1">({prop.parts.length} parts)</div>
                              </div>
                              <div className="text-lg group-hover:scale-125 transition">🎨</div>
                            </div>
                          </button>
                          {/* Plus button - Explorer style */}
                          <button
                            onClick={() => handleAddProp(prop)}
                            className="absolute -top-1 -right-1 bg-blue-600 hover:bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold opacity-0 group-hover:opacity-100 transition shadow-lg"
                            title={`Add ${prop.name}`}
                          >
                            +
                          </button>
                        </div>
                      ))
                    ) : (
                      <div className="text-xs text-gray-500 text-center py-2">No props found</div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Info footer */}
      <div className="p-2 border-t border-gray-700 bg-gray-900/50 text-xs text-gray-500 text-center flex-shrink-0">
        ✨ Detailed multi-part models - Click to add
      </div>
    </div>
  );
}
