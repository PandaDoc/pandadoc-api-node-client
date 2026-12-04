# .TemplateFoldersApi

All URIs are relative to *https://api.pandadoc.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createTemplateFolder**](TemplateFoldersApi.md#createTemplateFolder) | **POST** /public/v1/templates/folders | Create Template Folder
[**listTemplateFolders**](TemplateFoldersApi.md#listTemplateFolders) | **GET** /public/v1/templates/folders | List Template Folders
[**updateTemplateFolder**](TemplateFoldersApi.md#updateTemplateFolder) | **PUT** /public/v1/templates/folders/{folder_id} | Update Template Folder


# **createTemplateFolder**
> TemplatesFolderCreateResponse createTemplateFolder(templatesFolderCreateRequest)

Create a new folder to store your templates.  For the full list of folder operations and their limitations, see [Organize Templates and Folders](https://developers.pandadoc.com/docs/organize-folders). 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.TemplateFoldersApi(configuration);

const body:pd_api.TemplateFoldersApiCreateTemplateFolderRequest = {
  // TemplatesFolderCreateRequest | The folder to create.
  templatesFolderCreateRequest: {
    name: "A new template folder",
    parentUuid: "Nq8htXxFssmhRxAPSP4SBP",
  },
};

apiInstance.createTemplateFolder(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **templatesFolderCreateRequest** | **TemplatesFolderCreateRequest**| The folder to create. |


### Return type

**TemplatesFolderCreateResponse**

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
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listTemplateFolders**
> TemplatesFolderListResponse listTemplateFolders()

Get the list of folders that contain Templates in your account.  > 📘  >  > The root folder is not listed in the response.  For the full list of folder operations and their limitations, see [Organize Templates and Folders](https://developers.pandadoc.com/docs/organize-folders). 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.TemplateFoldersApi(configuration);

const body:pd_api.TemplateFoldersApiListTemplateFoldersRequest = {
  // string | The UUID of the folder containing folders. To list the folders located in the root folder, remove this parameter in the request. (optional)
  parentUuid: "Nq8htXxFssmhRxAPSP4SBP",
  // number | Specify how many items to return per page. Default is 50, maximum is 100.  (optional)
  count: 50,
  // number | Specify which page of the dataset to return.  (optional)
  page: 1,
};

apiInstance.listTemplateFolders(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **parentUuid** | [**string**] | The UUID of the folder containing folders. To list the folders located in the root folder, remove this parameter in the request. | (optional) defaults to undefined
 **count** | [**number**] | Specify how many items to return per page. Default is 50, maximum is 100.  | (optional) defaults to 50
 **page** | [**number**] | Specify which page of the dataset to return.  | (optional) defaults to undefined


### Return type

**TemplatesFolderListResponse**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**401** | Authentication error |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateTemplateFolder**
> TemplatesFolderUpdateResponse updateTemplateFolder(templatesFolderUpdateRequest)

Rename a templates folder.  For the full list of folder operations and their limitations, see [Organize Templates and Folders](https://developers.pandadoc.com/docs/organize-folders). 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.TemplateFoldersApi(configuration);

const body:pd_api.TemplateFoldersApiUpdateTemplateFolderRequest = {
  // string | The UUID of the folder that you are renaming. 
  folderId: "Nq8htXxFssmhRxAPSP4SBP",
  // TemplatesFolderUpdateRequest | The new folder name.
  templatesFolderUpdateRequest: {
    name: "Another template folder",
  },
};

apiInstance.updateTemplateFolder(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **templatesFolderUpdateRequest** | **TemplatesFolderUpdateRequest**| The new folder name. |
 **folderId** | [**string**] | The UUID of the folder that you are renaming.  | defaults to undefined


### Return type

**TemplatesFolderUpdateResponse**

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
**404** | Not found |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

