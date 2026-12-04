'use client'

import { Fragment, useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import {
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
  Radio,
  RadioGroup,
  Transition,
} from '@headlessui/react'

const Sun = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="group:hover:text-gray-100 h-6 w-6"
  >
    {/* hand-drawn sun: lumpy overshooting circle + uneven rays */}
    <path d="M10.4 7.9c-2.3.6-3.7 2.9-3.2 5.2.5 2.4 2.8 3.8 5.1 3.3 2.3-.5 3.8-2.6 3.4-4.9-.4-2.3-2.4-4-4.8-3.7-1 .1-1.9.6-2.6 1.3" />
    <path d="M9.2 11.7c0 1.3.8 2.5 2 3" strokeWidth={1} />
    <path d="M11.7 2.4c.2 1 .2 2.1.1 3.1M12.4 18.8c0 .8.1 1.8-.1 2.7M2.5 12.3c1-.2 2-.1 3 0M18.7 11.6c.8.1 1.7.2 2.7 0M5.1 4.9c.7.5 1.4 1.4 2 2.1M17 16.6c.5.6 1.2 1.4 2.1 2.1M19.1 5.6c-.6.4-1.4 1.1-2 1.8M6.9 17.1c-.5.5-1.1 1.1-1.6 1.9" />
  </svg>
)
const Moon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="group:hover:text-gray-100 h-6 w-6"
  >
    {/* hand-drawn crescent with an overshooting tip and a little sparkle */}
    <path d="M13.4 3.1C8.3 2.6 4 6.4 3.8 11.6c-.3 5 3.4 9.1 8.4 9.3 3.7.2 7-1.9 8.6-5-.9.4-1.9.6-2.9.6-4.2 0-7.5-3.4-7.4-7.6.1-2.5 1.3-4.6 3.1-5.9-.6.1-1.2.3-1.8.6" />
    <path d="M6.3 11.8c.1 3.2 2.3 5.9 5.3 6.7" strokeWidth={1} />
    <path d="M18.6 3.8c-.1 1 .1 2.1 0 3.1M17.1 5.4c1-.1 2.1.1 3.1 0" strokeWidth={1.3} />
  </svg>
)
const Monitor = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="group:hover:text-gray-100 h-6 w-6"
  >
    {/* hand-drawn monitor: wonky screen with overshooting corner, doubled neck */}
    <path d="M6.2 4.1c4.4-.2 8.9-.5 13.3-.2.8.1 1.3.6 1.3 1.4.2 3 .1 5.9-.2 8.9-.1.8-.6 1.3-1.4 1.4-4.6.3-9.3.4-13.9.1-.8-.1-1.4-.6-1.4-1.4-.3-2.9-.2-5.8 0-8.8.1-.9.6-1.4 1.5-1.4 1.2 0 2.3.2 3.3.3" />
    <path d="M5.9 12.4c-.1-1.6 0-3.3.2-4.9" strokeWidth={1} />
    <path d="M11.5 15.8c.2 1.2 0 2.4.2 3.6M12.7 15.9c-.1 1.1.1 2.2-.1 3.4" strokeWidth={1.3} />
    <path d="M7.4 19.9c3.1-.5 6.1-.3 9.2.1" />
  </svg>
)
const Blank = () => <svg className="h-6 w-6" />

const ThemeSwitch = () => {
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme, resolvedTheme } = useTheme()

  // When mounted on client, now we can show the UI
  useEffect(() => setMounted(true), [])

  return (
    <div className="flex items-center">
      <Menu as="div" className="relative inline-block text-left">
        <div className="hover:text-primary-500 dark:hover:text-primary-400 flex items-center justify-center">
          <MenuButton aria-label="Theme switcher" className="icon-wiggle">
            {mounted ? resolvedTheme === 'dark' ? <Moon /> : <Sun /> : <Blank />}
          </MenuButton>
        </div>
        <Transition
          as={Fragment}
          enter="transition ease-out duration-100"
          enterFrom="transform opacity-0 scale-95"
          enterTo="transform opacity-100 scale-100"
          leave="transition ease-in duration-75"
          leaveFrom="transform opacity-100 scale-100"
          leaveTo="transform opacity-0 scale-95"
        >
          <MenuItems className="ring-opacity-5 absolute right-0 z-50 mt-2 w-32 origin-top-right divide-y divide-gray-100 rounded-md bg-white ring-1 shadow-lg ring-black focus:outline-hidden dark:bg-gray-800">
            <RadioGroup value={theme} onChange={setTheme}>
              <div className="p-1">
                <Radio value="light">
                  <MenuItem>
                    {({ focus }) => (
                      <button
                        className={`${focus ? 'bg-gray-100 dark:bg-gray-700' : ''} group flex w-full items-center rounded-md px-2 py-2 text-sm`}
                      >
                        <div className="mr-2">
                          <Sun />
                        </div>
                        Light
                      </button>
                    )}
                  </MenuItem>
                </Radio>
                <Radio value="dark">
                  <MenuItem>
                    {({ focus }) => (
                      <button
                        className={`${
                          focus ? 'bg-gray-100 dark:bg-gray-700' : ''
                        } group flex w-full items-center rounded-md px-2 py-2 text-sm`}
                      >
                        <div className="mr-2">
                          <Moon />
                        </div>
                        Dark
                      </button>
                    )}
                  </MenuItem>
                </Radio>
                <Radio value="system">
                  <MenuItem>
                    {({ focus }) => (
                      <button
                        className={`${
                          focus ? 'bg-gray-100 dark:bg-gray-700' : ''
                        } group flex w-full items-center rounded-md px-2 py-2 text-sm`}
                      >
                        <div className="mr-2">
                          <Monitor />
                        </div>
                        System
                      </button>
                    )}
                  </MenuItem>
                </Radio>
              </div>
            </RadioGroup>
          </MenuItems>
        </Transition>
      </Menu>
    </div>
  )
}

export default ThemeSwitch
