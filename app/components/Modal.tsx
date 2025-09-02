// // components/ui/Modal.tsx
// "use client";

// import { ReactNode } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// type ModalProps = {
//   isOpen: boolean;            // Controls visibility
//   onClose: () => void;        // Close handler
//   children: ReactNode;        // Content inside the modal
//   fullScreen?: boolean;       // If true -> full-screen overlay
// };

// export default function Modal({ isOpen, onClose, children, fullScreen = false }: ModalProps) {
//   return (
//     <AnimatePresence>
//       {isOpen && (
//         <motion.div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//           onClick={onClose} // clicking outside closes modal
//         >
//           <motion.div
//             className={`bg-white rounded-2xl shadow-lg p-6 relative ${
//               fullScreen ? "w-full h-full" : "w-11/12 max-w-md"
//             }`}
//             initial={{ scale: 0.9, opacity: 0 }}
//             animate={{ scale: 1, opacity: 1 }}
//             exit={{ scale: 0.9, opacity: 0 }}
//             transition={{ duration: 0.2 }}
//             onClick={(e) => e.stopPropagation()} // prevents closing when clicking inside
//           >
//             {/* Close Button (optional) */}
//             <button
//               onClick={onClose}
//               className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
//             >
//               ✕
//             </button>

//             {children}
//           </motion.div>
//         </motion.div>
//       )}
//     </AnimatePresence>
//   );
// }
