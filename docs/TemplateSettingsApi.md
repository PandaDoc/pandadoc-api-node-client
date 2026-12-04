# .TemplateSettingsApi

All URIs are relative to *https://api.pandadoc.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**getTemplateSettings**](TemplateSettingsApi.md#getTemplateSettings) | **GET** /public/v2/templates/{template_id}/settings | Get Template Settings
[**getTemplateShares**](TemplateSettingsApi.md#getTemplateShares) | **GET** /public/v1/templates/{template_id}/shares | Get Template Sharing Settings
[**updateTemplateSettings**](TemplateSettingsApi.md#updateTemplateSettings) | **PATCH** /public/v2/templates/{template_id}/settings | Update Template Settings
[**updateTemplateSharingSettings**](TemplateSettingsApi.md#updateTemplateSharingSettings) | **PUT** /public/v1/templates/{template_id}/shares | Update Template Sharing Settings


# **getTemplateSettings**
> TemplateSettingsResponse getTemplateSettings()

Retrieves the settings for a specified template. Only the language field is currently supported. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.TemplateSettingsApi(configuration);

const body:pd_api.TemplateSettingsApiGetTemplateSettingsRequest = {
  // string | Unique identifier of the template to retrieve settings for.
  templateId: "BhVzRcxH9Z2LgfPPGXFUBa",
};

apiInstance.getTemplateSettings(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **templateId** | [**string**] | Unique identifier of the template to retrieve settings for. | defaults to undefined


### Return type

**TemplateSettingsResponse**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Successfully retrieved template settings. |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found error |  -  |
**429** | Too many requests error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getTemplateShares**
> TemplateSharesResponse getTemplateShares()

Retrieves template sharing settings. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.TemplateSettingsApi(configuration);

const body:pd_api.TemplateSettingsApiGetTemplateSharesRequest = {
  // string | Unique identifier of the Template to retrieve Shares for.
  templateId: "LuBWwWzfxzajJe2eqEcoeZ",
};

apiInstance.getTemplateShares(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **templateId** | [**string**] | Unique identifier of the Template to retrieve Shares for. | defaults to undefined


### Return type

**TemplateSharesResponse**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Successfully retrieved the Template\&#39;s Shares. |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateTemplateSettings**
> TemplateSettingsResponse updateTemplateSettings(templateSettingsUpdateRequest)

Updates the settings for a specified template. Only the language field is currently supported. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.TemplateSettingsApi(configuration);

const body:pd_api.TemplateSettingsApiUpdateTemplateSettingsRequest = {
  // string | Unique identifier of the template to update settings for.
  templateId: "BhVzRcxH9Z2LgfPPGXFUBa",
  // TemplateSettingsUpdateRequest | Template settings update request. Currently only `language` can be changed.
  templateSettingsUpdateRequest: {
    language: "en-US",
  },
};

apiInstance.updateTemplateSettings(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **templateSettingsUpdateRequest** | **TemplateSettingsUpdateRequest**| Template settings update request. Currently only &#x60;language&#x60; can be changed. |
 **templateId** | [**string**] | Unique identifier of the template to update settings for. | defaults to undefined


### Return type

**TemplateSettingsResponse**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Successfully updated template settings. |  -  |
**400** | Bad Request error |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found error |  -  |
**429** | Too many requests error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateTemplateSharingSettings**
> TemplateSharesResponse updateTemplateSharingSettings(templateSharesRequest)

Replaces the full list of Workspaces this Template is shared with. The caller must be a member of every Workspace being newly shared by this call. Unsharing a Workspace only requires permission to edit the Template. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.TemplateSettingsApi(configuration);

const body:pd_api.TemplateSettingsApiUpdateTemplateSharingSettingsRequest = {
  // string | Unique identifier of the Template whose Shares are being replaced.
  templateId: "LuBWwWzfxzajJe2eqEcoeZ",
  // TemplateSharesRequest | Sharing settings update request. Provide the complete set of Workspace IDs the Template should be shared with; an empty list removes all shares.
  templateSharesRequest: {
    workspaceIds: ["BhVzRcxH9Z2LgfPPGXFUBa","2eWSKSvVqmuVCnuUK3iWwD"],
  },
};

apiInstance.updateTemplateSharingSettings(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **templateSharesRequest** | **TemplateSharesRequest**| Sharing settings update request. Provide the complete set of Workspace IDs the Template should be shared with; an empty list removes all shares. |
 **templateId** | [**string**] | Unique identifier of the Template whose Shares are being replaced. | defaults to undefined


### Return type

**TemplateSharesResponse**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Successfully replaced the Template\&#39;s Shares. |  -  |
**400** | Bad Request |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

