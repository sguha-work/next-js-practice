"use client"
import { Provider } from "react-redux";
import { store } from "./store";
interface ReactProviderComponentProps {
    children: React.ReactNode
}
function ReduxProviderComponent(props: ReactProviderComponentProps) {
    return (
        <Provider store={store}>
            {props.children}
        </Provider>
    )
}

export default ReduxProviderComponent;