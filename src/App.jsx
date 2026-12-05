import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
// Below is Default Export, so we can use any name while importing
import Login from './User.Component'
// below is Named Export, so we need to use {} while importing
import { ReactJsxTutorial } from './react-tut-jsx-understanding'
import FuncReactUnderstanding from './function-understanding'
import { VariableInReact } from './Variable-in-React'
import StateReactUnderstanding from './State-React-Understanding'
import PropsReactUnderstanding from './Props-react-Understanding'
import PropsStyleJsxDefaultSend from './Props-Style-Jsx-Default-Send'
import { ChangeInputFieldValueDisplay } from './Change-Input-Field-Value-Display'
import CheckboxValueDisplay from './Change-Checkbox-Value-Display'
import RadioButtonDropdownDisplay from './Radio-Button-Dropdown-Display'
import { UnderstandLoop } from './Loop-in-Jsx'
import DeafultClockComponent from './Clock-dynamic-component'
import DropdownChangeColorClock from './Dropdown-chnage-color-for-clock'
import { NestedLoopJsx } from './Nested-Loop-Jsx'
import UseEffectsHooks from './Hooks-Understanding/Use-Effects-Hooks-Understanding'
import InlineCssRecat from './styled_css_in_react_with_diff_methods/inline-css-react-understanding'
import ExternalCssPractice from './styled_css_in_react_with_diff_methods/external-css-practice'
import UseRefHooks from './Hooks-Understanding/UseRef-Hooks'
import UseFormStatusHooks from './Hooks-Understanding/UseFormStatus-Hooks'
import UnControlledFunc from './Uncontrolled-Component'
import PassFunctionAsProps from './React-Advance-Concepts/Pass-Func-As-Props'
import UseTransitionHookUnderstanding from './Hooks-Understanding/UsetRansitionhooks'
import ImpurePureComponent from './React-Advance-Concepts/Pure-Component'
import PureFunction from './React-Advance-Concepts/Pure-Component'
import DerivedState from './React-Advance-Concepts/Derived-State'
import LiftingStateUpParent from './React-Advance-Concepts/Lifting-State-Up-React'
import UpdateObjState from './Hooks-Understanding/Updating-objects-of-state'
import UpdateArrayObjects from './Hooks-Understanding/Update-Array-Objects-List'
import useToggleHooks from './custom-hooks/useToggle'
import ParentContextAPI from './Context-Api-Understand/Parent-context'
import ReactRouterParent from './React-Routers/react-router-parent'
import Crud_Main from './crud_app_route/crud_main'
import VlidationForm from './Validations-Form/validation-forms'
import ValidationFormAdvanced from './Validations-Form/Advanced-Validation/forms-html'
import UseReducerHooks from './Hooks-Understanding/useReducer-alternate-state'
import ParentFunctionLazyLoad from './React-Advance-Concepts/Lazy-loadig-parent'
import UseAPIParentFunc from './useAPI/useAPI-Parent'
import ColorMixtureParent from './color_mixture_code/color-mixture-parent'
function App() {
  const [count, setCount] = useState(0)
  let userObj = [
    {
      "name": "Aditya Jain",
      "age": 25,
      "email": "adi@test.com"
    }
  ]
  const [userDetails, showUserDetails] = useState(false)
  const [isDisplay, setDisplay] = useToggleHooks(true)
  const [hideShow, setHideShow] = useToggleHooks()
  return (
    <div>
      {/* <h1>Logo</h1> */}
      {/* <Login />
      <ReactJsxTutorial />
      <VariableInReact />
      <StateReactUnderstanding />
      <FuncReactUnderstanding /> */}
      {/* <PropsReactUnderstanding name="Aditya Jain" age={25} /> */}
      {/* <button onClick={() => showUserDetails(!userDetails)}>Toggle User Details</button> */}
      {/* {userObj && userDetails && <PropsReactUnderstanding userList={userObj} />} */}
      {/* <ChangeInputFieldValueDisplay /> */}
      {/* {userObj && userDetails ? <PropsReactUnderstanding userList={userObj} /> : null} */}
      {/* <PropsStyleJsxDefaultSend custom_color="darkblue">
        <p>This is a child component</p>
      </PropsStyleJsxDefaultSend> */}
      {/* <CheckboxValueDisplay />
      <RadioButtonDropdownDisplay /> */}
      {/* <UnderstandLoop /> */}
      {/* <DropdownChangeColorClock /> */}
      {/* <NestedLoopJsx /> */}
      {/* <UseEffectsHooks /> */}
      {/* <ExternalCssPractice />
      <h1 className="containerStyleExt">below is internal CSS folder and above is External growth</h1>
      <InlineCssRecat /> */}

      {/* <UseRefHooks /> */}

      {/* <UseFormStatusHooks /> */}
      {/* <UnControlledFunc /> */}
      {/* <PassFunctionAsProps /> */}
      {/* <UseTransitionHookUnderstanding /> */}
      {/* <ImpurePureComponent /> */}
      {/* <PureFunction /> */}
      {/* <DerivedState /> */}
      {/* <LiftingStateUpParent /> */}
      {/* <UpdateObjState /> */}
      {/* <UpdateArrayObjects /> */}
      {/* <button onClick={setDisplay}>Toggle Heading</button>
      <button onClick={(e) => setHideShow(false)}>HideHeading</button>
      <button onClick={() => setHideShow(true)}>ShowHeading</button>
      {
        isDisplay ? <h1>Custom Hooks Testing through Toggle Hooks</h1> : null
      }
      <hr />
      {
        hideShow ? <h1>Custom Hooks Testing from Hide and show Function</h1> : null
      } */}

      {/* <ParentContextAPI /> */}
      {/* <ReactRouterParent /> */}
      {/* <Crud_Main /> */}
      {/* <VlidationForm /> */}
      {/* <ValidationFormAdvanced /> */}
      {/* <UseReducerHooks /> */}
      {/* <ParentFunctionLazyLoad /> */}
      {/* <UseAPIParentFunc /> */}
      <ColorMixtureParent />
    </div>
  )
}

export default App
