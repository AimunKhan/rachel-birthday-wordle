import { Dialog, Transition } from "@headlessui/react";
import { Fragment } from "react";
import { Cell } from "../grid/Cell";

type Props = {
  isOpen: boolean;
  handleClose: () => void;
};

export const InfoModal = ({ isOpen, handleClose }: Props) => {
  return (
    <Transition.Root show={isOpen} as={Fragment}>
      <Dialog
        as="div"
        className="fixed z-10 inset-0 overflow-y-auto"
        onClose={handleClose}
      >
        <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <Dialog.Overlay className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" />
          </Transition.Child>

          <span
            className="hidden sm:inline-block sm:align-middle sm:h-screen"
            aria-hidden="true"
          >
            &#8203;
          </span>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
            enterTo="opacity-100 translate-y-0 sm:scale-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100 translate-y-0 sm:scale-100"
            leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
          >
            <div className="inline-block align-bottom bg-white rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-sm sm:w-full sm:p-6">
              <div>
                <div className="text-center">
                  <Dialog.Title
                    as="h3"
                    className="text-lg leading-6 font-medium text-gray-900"
                  >
                    How to play
                  </Dialog.Title>
                  <div className="mt-2">
                    <p className="text-sm text-gray-500">
                      Guess the password. After each guess, the color
                      of the tiles will change to show how close your guess was
                      to the password.
                    </p>

                    <div className="flex justify-center mb-1 mt-4">
                      <Cell value="E" />
                      <Cell value="1" />
                      <Cell value="7" status="correct" />
                      <Cell value="2" />
                      <Cell value="4" />
                      <Cell value="0" />
                      <Cell value="K" />
                      <Cell value="Q" />
                      <Cell value="9" />
                      <Cell value="5" />
                      <Cell value="T" />
                      <Cell value="4" />
                      <Cell value="W" />
                      <Cell value="T" />
                      <Cell value="H" />
                      <Cell value="1" />
                    </div>
                    <p className="text-sm text-gray-500">
                      The character 7 is in the password and in the correct spot.
                    </p>

                    <div className="flex justify-center mb-1 mt-4">
                      <Cell value="E" />
                      <Cell value="1" />
                      <Cell value="7" />
                      <Cell value="2" />
                      <Cell value="5" status="present" />
                      <Cell value="P" />
                      <Cell value="6" />
                      <Cell value="M" />
                      <Cell value="L" />
                      <Cell value="F" />
                      <Cell value="W" />
                      <Cell value="M" />
                      <Cell value="B" />
                      <Cell value="H" />
                      <Cell value="6" />
                      <Cell value="8" />
                    </div>
                    <p className="text-sm text-gray-500">
                      The character 5 is in the password but in the wrong spot.
                    </p>

                    <div className="flex justify-center mb-1 mt-4">
                      <Cell value="A" />
                      <Cell value="B" />
                      <Cell value="C" />
                      <Cell value="D" />
                      <Cell value="E" />
                      <Cell value="F" />
                      <Cell value="G" />
                      <Cell value="H" />
                      <Cell value="I" />
                      <Cell value="J" status="absent" />
                      <Cell value="K" />
                      <Cell value="L" />
                      <Cell value="M" />
                      <Cell value="N" />
                      <Cell value="O" />
                      <Cell value="P" />
                    </div>
                    <p className="text-sm text-gray-500">
                      The character J is not in the password in any position.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition.Root>
  );
};
