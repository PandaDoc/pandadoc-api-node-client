# .UsersApi

All URIs are relative to *https://api.pandadoc.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createAccessToken**](UsersApi.md#createAccessToken) | **POST** /oauth2/access_token | Create Access Token
[**createApiKey**](UsersApi.md#createApiKey) | **POST** /public/v1/workspaces/{workspace_id}/api-keys | Create API Key
[**createUser**](UsersApi.md#createUser) | **POST** /public/v1/users | Create User
[**createWorkspace**](UsersApi.md#createWorkspace) | **POST** /public/v1/workspaces | Create Workspace
[**deactivateWorkspace**](UsersApi.md#deactivateWorkspace) | **POST** /public/v1/workspaces/{workspace_id}/deactivate | Deactivate Workspace
[**detailsUser**](UsersApi.md#detailsUser) | **GET** /public/v1/users/{user_id} | Get User Details
[**listUsers**](UsersApi.md#listUsers) | **GET** /public/v1/users | List Users
[**listWorkspaces**](UsersApi.md#listWorkspaces) | **GET** /public/v1/workspaces | List Workspaces
[**updateWorkspace**](UsersApi.md#updateWorkspace) | **PATCH** /public/beta/workspaces/{workspace_id} | [Beta] Update Workspace


# **createAccessToken**
> OAuth2AccessTokenResponse createAccessToken()

Create or refresh an access token to make requests on behalf of a user. This endpoint is used to obtain an `access_token` and `refresh_token` for the first time, and to refresh the `access_token` when it expires. This endpoint is part of OAuth 2.0 implementation. You need to configure OAuth App to obtain `client_id` and `client_secret`. Read more about [OAuth 2.0 implementation](https://developers.pandadoc.com/reference/authentication-process). Make sure you\'re sending the header `Content-Type: application/x-www-form-urlencoded`.   ## Create Access Token As a result of the OAuth 2.0 user authentication process, you should get a `code` that can be exchanged for an `access_token`. Use this endpoint to do this exchange, and to refresh the token later.  > 🚧 Invalid Grant? >  > If you receive an `invalid grant` response, the `code` from the [Authorize a PandaDoc User](ref:authorize-a-user) step above has most likely expired or was already used. The `code` is valid for **60 seconds** and can be used only once, so exchange it for an `access_token` right after the redirect. A new `code` value must be generated if it expired, if you wish to change API users or permissions, or simply to get a new `code` value for the same PandaDoc user.  > 📘 expires_in >  > `expires_in` is based in seconds. Currently, a token expires in 31535999 seconds = 1 year.  ## Refresh Access Token Eventually, `access_token` expires and accessing an API method returns **401 unauthorized**. Your application needs to refresh the OAuth2 token with the stored `refresh_token` returned when initially creating an access token.  Once refreshed, calls on behalf of the originally authorized user can resume immediately. Use the newly returned `access_token` for all future API requests.  > 🚧 Invalid Grant? >  > If you receive an `invalid grant` response, it is likely because your `refresh_token` is invalid. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.UsersApi(configuration);

const body:pd_api.UsersApiCreateAccessTokenRequest = {
  // string | This value must be set to `refresh_token`. (optional)
  grantType: "refresh_token",
  // string | Client ID that is automatically generated after application creation in the Developer Dashboard. (optional)
  clientId: "479a3c7ba4a8d3cf28702",
  // string | Client secret that is automatically generated after application creation in the Developer Dashboard. (optional)
  clientSecret: "a66515d3caf9183b8cad3eee546bcba892b45b01",
  // string | `auth_code` from the server on the previous step (Authorize a PandaDoc User). Valid for 60 seconds and can be used only once.  (optional)
  code: "a9a60d4dabb61ade665c712d2b41766e7bb9a2f9",
  // string | Requested permissions. Use `read write` as the default value to send documents. `read+write` is deprecated; use `read write`.  (optional)
  scope: "read write",
  // string | `refresh_token` you received and stored from the server when initially creating an `access_token`.  (optional)
  refreshToken: "f61cc0cffd437c9a596f0acc8eb6f502a7a429d7",
};

apiInstance.createAccessToken(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **grantType** | [**string**] | This value must be set to &#x60;refresh_token&#x60;. | (optional) defaults to 'refresh_token'
 **clientId** | [**string**] | Client ID that is automatically generated after application creation in the Developer Dashboard. | (optional) defaults to undefined
 **clientSecret** | [**string**] | Client secret that is automatically generated after application creation in the Developer Dashboard. | (optional) defaults to undefined
 **code** | [**string**] | &#x60;auth_code&#x60; from the server on the previous step (Authorize a PandaDoc User). Valid for 60 seconds and can be used only once.  | (optional) defaults to undefined
 **scope** | [**string**]**Array<&#39;read&#39; &#124; &#39;write&#39; &#124; &#39;read write&#39;>** | Requested permissions. Use &#x60;read write&#x60; as the default value to send documents. &#x60;read+write&#x60; is deprecated; use &#x60;read write&#x60;.  | (optional) defaults to undefined
 **refreshToken** | [**string**] | &#x60;refresh_token&#x60; you received and stored from the server when initially creating an &#x60;access_token&#x60;.  | (optional) defaults to undefined


### Return type

**OAuth2AccessTokenResponse**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/x-www-form-urlencoded
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createApiKey**
> ApiKeyCreateResponse createApiKey(apiKeyCreateRequest)

Generate a new API key for the workspace. Check out [API Key Authentication article](https://developers.pandadoc.com/reference/api-key-authentication-process) for detailed API Keys description.  > 📘  > - Only an **Org Admin** can generate an API keys. > - To make another user a key\'s owner, pass `user_id` of this user. The user should has an **Admin** role in the workspace. > - Generating a new key invalidates existing key with the same type. Using this request, you can deactivate the key you\'re using for the request. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.UsersApi(configuration);

const body:pd_api.UsersApiCreateApiKeyRequest = {
  // string | Workspace id.
  workspaceId: "BhVzRcxH9Z2LgfPPGXFUBa",
  // ApiKeyCreateRequest | The type of API key to generate and, optionally, the workspace admin who will own it.
  apiKeyCreateRequest: {
    userId: "2eWSKSvVqmuVCnuUK3iWwD",
    type: "sandbox",
  },
};

apiInstance.createApiKey(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **apiKeyCreateRequest** | **ApiKeyCreateRequest**| The type of API key to generate and, optionally, the workspace admin who will own it. |
 **workspaceId** | [**string**] | Workspace id. | defaults to undefined


### Return type

**ApiKeyCreateResponse**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createUser**
> UserCreateResponse createUser(userCreateRequest)

Create users, and assign them roles, licenses, and workspaces.  - You must be an organization admin to create users. - We check that the user email domain matches your organization domain. - We check that the user email and phone number have a valid format. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.UsersApi(configuration);

const body:pd_api.UsersApiCreateUserRequest = {
  // UserCreateRequest | The user to create and the workspaces, roles and license to assign.
  userCreateRequest: {
    user: {
      email: "email@example.com",
      firstName: "John",
      lastName: "Doe",
      phoneNumber: "+14842634627",
    },
    workspaces: [
      {
        workspaceId: "2eWSKSvVqmuVCnuUK3iWwD",
        role: "Member",
      },
    ],
    license: "Full",
  },
  // boolean | Send a confirmation email to the user that was added to workspace(s). (optional)
  notifyUser: false,
  // boolean | Send a confirmation email to all workspace admins indicating that the user has been added to the workspace. (optional)
  notifyWsAdmins: false,
};

apiInstance.createUser(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **userCreateRequest** | **UserCreateRequest**| The user to create and the workspaces, roles and license to assign. |
 **notifyUser** | [**boolean**] | Send a confirmation email to the user that was added to workspace(s). | (optional) defaults to undefined
 **notifyWsAdmins** | [**boolean**] | Send a confirmation email to all workspace admins indicating that the user has been added to the workspace. | (optional) defaults to undefined


### Return type

**UserCreateResponse**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**201** | OK |  -  |
**400** | Bad Request |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createWorkspace**
> WorkspaceCreateResponse createWorkspace(workspaceCreateRequest)

Create a workspace in your organization.  - You need to be an Org Admin to create a workspace. - You will be added to the new workspace with an Admin role. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.UsersApi(configuration);

const body:pd_api.UsersApiCreateWorkspaceRequest = {
  // WorkspaceCreateRequest | The workspace to create.
  workspaceCreateRequest: {
    name: "A new workspace",
    iconUrl: "https://cdn.example.com/icons/workspace.png",
    settings: {
      allowJoinByDomain: true,
      allowRequestAccess: true,
    },
  },
};

apiInstance.createWorkspace(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **workspaceCreateRequest** | **WorkspaceCreateRequest**| The workspace to create. |


### Return type

**WorkspaceCreateResponse**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**201** | OK |  -  |
**400** | Bad Request |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deactivateWorkspace**
> any deactivateWorkspace()

Deactivate the workspace, remove all the members from it and make it  unavailable. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.UsersApi(configuration);

const body:pd_api.UsersApiDeactivateWorkspaceRequest = {
  // string | Workspace id.
  workspaceId: "BhVzRcxH9Z2LgfPPGXFUBa",
  // any | Optional deactivation options. Send an empty object when no options are needed. (optional)
  body: {},
};

apiInstance.deactivateWorkspace(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **body** | **any**| Optional deactivation options. Send an empty object when no options are needed. |
 **workspaceId** | [**string**] | Workspace id. | defaults to undefined


### Return type

**any**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Workspace was deactivated successfully. |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **detailsUser**
> UserDetailsResponse detailsUser()

Get detailed information about a specific user by their ID, including contact information, license type, and workspace roles.  You must be an organization admin to get user details. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.UsersApi(configuration);

const body:pd_api.UsersApiDetailsUserRequest = {
  // string | A unique identifier of the user.
  userId: "ajnN7eGutJZsRKjQrNuPkh",
};

apiInstance.detailsUser(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **userId** | [**string**] | A unique identifier of the user. | defaults to undefined


### Return type

**UserDetailsResponse**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | User details. |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listUsers**
> UserListResponse listUsers()

Get a list of all users with membership in your organization, with their contact information, license type, and workspace roles.  You must be an organization admin to list users. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.UsersApi(configuration);

const body:pd_api.UsersApiListUsersRequest = {
  // number | Number of elements in page. (optional)
  count: 10,
  // number | Page number. (optional)
  page: 1,
  // boolean | Filter option - show users with removed memberships. (optional)
  showRemoved: false,
};

apiInstance.listUsers(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **count** | [**number**] | Number of elements in page. | (optional) defaults to 50
 **page** | [**number**] | Page number. | (optional) defaults to 1
 **showRemoved** | [**boolean**] | Filter option - show users with removed memberships. | (optional) defaults to true


### Return type

**UserListResponse**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Page of users. |  -  |
**401** | Authentication error |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listWorkspaces**
> WorkspaceListResponse listWorkspaces()

Get a list of all the active workspaces in the organization. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.UsersApi(configuration);

const body:pd_api.UsersApiListWorkspacesRequest = {
  // string | Search query, case-insensitive. Filters the results by name; for documents, also by reference number (stored on the template level).  (optional)
  q: "Sample Document",
  // number | Specify how many items to return per page. Default is 50, maximum is 100.  (optional)
  count: 50,
  // number | Page number. (optional)
  page: 1,
};

apiInstance.listWorkspaces(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **q** | [**string**] | Search query, case-insensitive. Filters the results by name; for documents, also by reference number (stored on the template level).  | (optional) defaults to undefined
 **count** | [**number**] | Specify how many items to return per page. Default is 50, maximum is 100.  | (optional) defaults to 50
 **page** | [**number**] | Page number. | (optional) defaults to 1


### Return type

**WorkspaceListResponse**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Page of workspaces |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateWorkspace**
> WorkspaceUpdateResponse updateWorkspace(workspaceUpdateRequest)

Update a workspace\'s name and branding.  - You need to be an Org Admin to update a workspace. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.UsersApi(configuration);

const body:pd_api.UsersApiUpdateWorkspaceRequest = {
  // string | Workspace id. 
  workspaceId: "BhVzRcxH9Z2LgfPPGXFUBa",
  // WorkspaceUpdateRequest | Workspace fields to update. Omit a field to keep its current value. Send `null` in `branding.logo_url` or `branding.accent_color` to clear the customer-facing branding. 
  workspaceUpdateRequest: {
    name: "Renamed workspace",
    iconUrl: "https://cdn.example.com/icons/workspace.png",
    branding: {
      logoUrl: "https://cdn.example.com/logos/workspace.png",
      accentColor: "#248567",
    },
  },
};

apiInstance.updateWorkspace(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **workspaceUpdateRequest** | **WorkspaceUpdateRequest**| Workspace fields to update. Omit a field to keep its current value. Send &#x60;null&#x60; in &#x60;branding.logo_url&#x60; or &#x60;branding.accent_color&#x60; to clear the customer-facing branding.  |
 **workspaceId** | [**string**] | Workspace id.  | defaults to undefined


### Return type

**WorkspaceUpdateResponse**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

